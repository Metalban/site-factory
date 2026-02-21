#!/usr/bin/env node
/**
 * Site Factory Generator
 *
 * Reads prospects from data/prospects/geneva.json, selects the top prospect
 * (or one specified by ID), and generates 3 SiteData configurations --
 * one per template variant (modern, corporate, creative).
 *
 * Output is written to data/generated/{prospect-id}/:
 *   - proposal-1.json  (modern)
 *   - proposal-2.json  (corporate)
 *   - proposal-3.json  (creative)
 *   - manifest.json
 */

import { readFile, mkdir, writeFile } from 'node:fs/promises';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

import type { Prospect, SiteData, TemplateStyle, ProposalManifest } from './types.js';
import { generateContent } from './content-generator.js';
import { getPalette } from './color-palettes.js';

// ---------------------------------------------------------------------------
// Paths
// ---------------------------------------------------------------------------

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

/** Monorepo root (packages/generator/src -> ../../..) */
const ROOT = join(__dirname, '..', '..', '..');

const PROSPECTS_PATH = join(ROOT, 'data', 'prospects', 'geneva.json');
const GENERATED_DIR = join(ROOT, 'data', 'generated');

// ---------------------------------------------------------------------------
// Template variant definitions
// ---------------------------------------------------------------------------

const TEMPLATE_VARIANTS: { style: TemplateStyle; label: string; taglineIndex: number }[] = [
  { style: 'modern', label: 'Moderne', taglineIndex: 0 },
  { style: 'corporate', label: 'Corporate', taglineIndex: 1 },
  { style: 'creative', label: 'Creatif', taglineIndex: 2 },
];

// ---------------------------------------------------------------------------
// Core logic
// ---------------------------------------------------------------------------

/**
 * Load prospects from the JSON data file.
 */
async function loadProspects(): Promise<Prospect[]> {
  const raw = await readFile(PROSPECTS_PATH, 'utf-8');
  return JSON.parse(raw) as Prospect[];
}

/**
 * Find a prospect by ID, or return the highest-scored prospect.
 */
function selectProspect(prospects: Prospect[], prospectId?: string): Prospect {
  if (prospectId) {
    const match = prospects.find((p) => p.id === prospectId);
    if (!match) {
      throw new Error(`Prospect with ID "${prospectId}" not found.`);
    }
    return match;
  }

  if (prospects.length === 0) {
    throw new Error('No prospects available.');
  }

  // Sort by score descending and take the first
  const sorted = [...prospects].sort((a, b) => b.score - a.score);
  return sorted[0];
}

/**
 * Build a SiteData object for a given prospect + template variant.
 */
function buildSiteData(
  prospect: Prospect,
  style: TemplateStyle,
  taglineIndex: number,
): SiteData {
  const content = generateContent(prospect, taglineIndex);
  const palette = getPalette(style);

  return {
    companyName: prospect.companyName,
    tagline: content.taglines[taglineIndex % content.taglines.length],
    description: content.description,
    services: content.services,
    contact: {
      address: prospect.address,
      phone: prospect.phone,
      email: prospect.email,
    },
    primaryColor: palette.primaryColor,
    secondaryColor: palette.secondaryColor,
  };
}

/**
 * Generate 3 proposals for a prospect and write them to disk.
 */
async function generateProposals(prospect: Prospect): Promise<void> {
  const outputDir = join(GENERATED_DIR, prospect.id);
  await mkdir(outputDir, { recursive: true });

  const manifestProposals: ProposalManifest['proposals'] = [];

  for (let i = 0; i < TEMPLATE_VARIANTS.length; i++) {
    const variant = TEMPLATE_VARIANTS[i];
    const siteData = buildSiteData(prospect, variant.style, variant.taglineIndex);

    const filename = `proposal-${i + 1}.json`;
    const filepath = join(outputDir, filename);

    await writeFile(filepath, JSON.stringify(siteData, null, 2), 'utf-8');
    console.log(`  ✓ ${filename} (${variant.label} / ${variant.style})`);

    manifestProposals.push({
      file: filename,
      template: variant.style,
      tagline: siteData.tagline,
    });
  }

  // Write manifest
  const manifest: ProposalManifest = {
    prospectId: prospect.id,
    companyName: prospect.companyName,
    sector: prospect.sector,
    city: prospect.city,
    score: prospect.score,
    generatedAt: new Date().toISOString(),
    proposals: manifestProposals,
  };

  const manifestPath = join(outputDir, 'manifest.json');
  await writeFile(manifestPath, JSON.stringify(manifest, null, 2), 'utf-8');
  console.log(`  ✓ manifest.json`);
}

// ---------------------------------------------------------------------------
// CLI entry point
// ---------------------------------------------------------------------------

async function main(): Promise<void> {
  const prospectId = process.argv[2]; // optional: pass a prospect ID as first arg

  console.log('Site Factory Generator');
  console.log('======================\n');

  // Load prospects
  console.log(`Loading prospects from ${PROSPECTS_PATH} ...`);
  const prospects = await loadProspects();
  console.log(`  Found ${prospects.length} prospects.\n`);

  // Select prospect
  const prospect = selectProspect(prospects, prospectId);
  console.log(`Selected prospect: ${prospect.companyName}`);
  console.log(`  Sector : ${prospect.sector}`);
  console.log(`  City   : ${prospect.city}`);
  console.log(`  Score  : ${prospect.score}`);
  console.log(`  ID     : ${prospect.id}\n`);

  // Generate proposals
  console.log('Generating 3 proposals ...');
  await generateProposals(prospect);

  const outputDir = join(GENERATED_DIR, prospect.id);
  console.log(`\nDone! Proposals saved to:\n  ${outputDir}/`);
}

main().catch((err) => {
  console.error('Generator failed:', err);
  process.exit(1);
});
