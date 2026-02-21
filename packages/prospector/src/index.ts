/**
 * Site Factory - Prospector
 *
 * Main entry point that orchestrates the prospection pipeline:
 *   1. Load business data (seed or live scrape)
 *   2. Score each business with the analyzer
 *   3. Sort by score (highest potential first)
 *   4. Save results to data/prospects/geneva.json
 *   5. Print top 5 to console
 */

import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { fetchBusinesses, defaultConfig } from './scraper.js';
import { analyzeAll } from './analyzer.js';
import type { Prospect } from './types.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

/** Absolute path to the project root (SITE-FACTORY) */
const PROJECT_ROOT = resolve(__dirname, '..', '..', '..');

/** Where scored prospect data is written */
const OUTPUT_PATH = resolve(PROJECT_ROOT, 'data', 'prospects', 'geneva.json');

// ---------------------------------------------------------------------------
// Pretty-print helpers
// ---------------------------------------------------------------------------

function printDivider(): void {
  console.log('─'.repeat(60));
}

function printProspect(p: Prospect, rank: number): void {
  const website = p.currentWebsite ?? '(aucun site)';
  console.log(`  #${rank}  ${p.companyName}`);
  console.log(`       Secteur : ${p.sector}`);
  console.log(`       Adresse : ${p.address}`);
  console.log(`       Site    : ${website}`);
  console.log(`       Score   : ${p.score}/100  (secteur ${p.scoreDetails.sectorPotential} | site ${p.scoreDetails.websiteQuality} | taille ${p.scoreDetails.businessSize})`);
  printDivider();
}

// ---------------------------------------------------------------------------
// Pipeline
// ---------------------------------------------------------------------------

async function main(): Promise<void> {
  console.log('\n=== Site Factory - Prospector ===\n');

  // 1. Fetch raw business data
  const businesses = await fetchBusinesses(defaultConfig);
  console.log(`[pipeline] ${businesses.length} entreprises chargées.\n`);

  // 2. Score and sort
  const prospects = analyzeAll(businesses);

  // 3. Save to disk
  const outputDir = dirname(OUTPUT_PATH);
  await mkdir(outputDir, { recursive: true });
  await writeFile(OUTPUT_PATH, JSON.stringify(prospects, null, 2), 'utf-8');
  console.log(`[pipeline] Résultats sauvegardés dans ${OUTPUT_PATH}\n`);

  // 4. Print top 5
  printDivider();
  console.log('  TOP 5 PROSPECTS - Genève');
  printDivider();

  const top5 = prospects.slice(0, 5);
  top5.forEach((p, i) => printProspect(p, i + 1));

  // Summary
  const withSite = prospects.filter((p) => p.currentWebsite).length;
  const withoutSite = prospects.length - withSite;
  console.log(`\n  Résumé: ${prospects.length} prospects total`);
  console.log(`    - Avec site existant : ${withSite}`);
  console.log(`    - Sans site web      : ${withoutSite}`);
  console.log(`    - Score moyen        : ${prospects.length > 0 ? Math.round(prospects.reduce((s, p) => s + p.score, 0) / prospects.length) : 0}/100`);
  console.log('');
}

main().catch((err) => {
  console.error('[prospector] Fatal error:', err);
  process.exit(1);
});
