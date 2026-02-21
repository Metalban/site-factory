/**
 * Analyzer module: scores each prospect on how likely they are to need
 * a new or improved website.
 *
 * Final score is a weighted average of three dimensions:
 *   - sectorPotential : how much impact a website has in this sector
 *   - websiteQuality  : inverted quality (missing or bad site = HIGH score)
 *   - businessSize    : estimated revenue potential / willingness to pay
 */

import type { Prospect, RawBusiness, ScoreDetails, ScoringWeights } from './types.js';
import { randomUUID } from 'node:crypto';

// ---------------------------------------------------------------------------
// Sector potential map (0-100)
// ---------------------------------------------------------------------------

/**
 * How important is a modern website for businesses in this sector?
 * Higher = the business really should have a great site.
 */
const SECTOR_POTENTIAL: Record<string, number> = {
  restaurant:      85,
  traiteur:        80,
  boulangerie:     60,
  boucherie:       55,
  coiffeur:        70,
  esthetique:      75,
  dentiste:        90,
  physiotherapie:  80,
  pharmacie:       65,
  opticien:        70,
  avocat:          90,
  fiduciaire:      85,
  architecte:      95, // portfolio-driven
  menuiserie:      70,
  plombier:        65,
  serrurier:       60,
  garage:          70,
  nettoyage:       60,
  fleuriste:       75,
};

const DEFAULT_SECTOR_POTENTIAL = 65;

// ---------------------------------------------------------------------------
// Website quality heuristics
// ---------------------------------------------------------------------------

/**
 * Evaluate how "bad" the current website situation is.
 * Returns 0-100 where 100 = the business desperately needs a new site.
 */
function evaluateWebsiteNeed(website: string | undefined): number {
  // No website at all -> very high need
  if (!website) return 95;

  const url = website.toLowerCase();

  let score = 50; // baseline: they have *something*

  // HTTP only (no HTTPS) -> outdated
  if (url.startsWith('http://') && !url.startsWith('https://')) {
    score += 15;
  }

  // Looks like a free/DIY site
  if (
    url.includes('wix.com') ||
    url.includes('jimdo.com') ||
    url.includes('weebly.com') ||
    url.includes('wordpress.com') ||
    url.includes('blogspot')
  ) {
    score += 20;
  }

  // Very long or messy URL -> likely amateurish
  if (url.length > 40) {
    score += 5;
  }

  // "www" prefix in 2026 is mildly dated
  if (url.includes('www.')) {
    score += 5;
  }

  return Math.min(score, 100);
}

// ---------------------------------------------------------------------------
// Business size estimation
// ---------------------------------------------------------------------------

/**
 * Rough estimate of business size / ability to pay for a website.
 * Based on sector and location signals.
 */
function estimateBusinessSize(business: RawBusiness): number {
  const sector = business.sector.toLowerCase();

  // Professional services tend to have higher budgets
  const highBudgetSectors = ['avocat', 'fiduciaire', 'architecte', 'dentiste'];
  const mediumBudgetSectors = ['restaurant', 'traiteur', 'garage', 'pharmacie', 'opticien', 'physiotherapie', 'esthetique'];

  let base: number;
  if (highBudgetSectors.includes(sector)) {
    base = 80;
  } else if (mediumBudgetSectors.includes(sector)) {
    base = 60;
  } else {
    base = 45;
  }

  // Premium Geneva addresses get a small boost
  const premiumStreets = [
    'rue du rhône',
    'quai du mont-blanc',
    'rue du mont-blanc',
    'rue du marché',
    'place du molard',
    'rue de la confédération',
    'rue de rive',
  ];
  const addressLower = business.address.toLowerCase();
  if (premiumStreets.some((s) => addressLower.includes(s))) {
    base += 10;
  }

  return Math.min(base, 100);
}

// ---------------------------------------------------------------------------
// Main scoring function
// ---------------------------------------------------------------------------

const DEFAULT_WEIGHTS: ScoringWeights = {
  sectorPotential: 0.30,
  websiteQuality: 0.45,
  businessSize: 0.25,
};

/**
 * Score a single raw business and return a full Prospect object.
 */
export function scoreProspect(
  business: RawBusiness,
  weights: ScoringWeights = DEFAULT_WEIGHTS,
): Prospect {
  const sectorKey = business.sector.toLowerCase();
  const sectorPotential = SECTOR_POTENTIAL[sectorKey] ?? DEFAULT_SECTOR_POTENTIAL;
  const websiteQuality = evaluateWebsiteNeed(business.currentWebsite);
  const businessSize = estimateBusinessSize(business);

  const scoreDetails: ScoreDetails = {
    sectorPotential,
    websiteQuality,
    businessSize,
  };

  const rawScore =
    sectorPotential * weights.sectorPotential +
    websiteQuality * weights.websiteQuality +
    businessSize * weights.businessSize;

  const score = Math.round(Math.min(rawScore, 100));

  return {
    id: randomUUID(),
    companyName: business.companyName,
    sector: business.sector,
    city: business.city,
    address: business.address,
    phone: business.phone,
    email: business.email,
    currentWebsite: business.currentWebsite,
    score,
    scoreDetails,
    status: 'new',
  };
}

/**
 * Score an array of raw businesses and return sorted prospects (highest first).
 */
export function analyzeAll(
  businesses: RawBusiness[],
  weights?: ScoringWeights,
): Prospect[] {
  const prospects = businesses.map((b) => scoreProspect(b, weights));
  prospects.sort((a, b) => b.score - a.score);
  return prospects;
}
