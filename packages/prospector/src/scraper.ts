/**
 * Scraper module for finding businesses in Swiss directories.
 *
 * Currently operates in seed mode (using local JSON data).
 * The live-scraping interface is stubbed out for future integration
 * with local.ch, search.ch, or similar Swiss business directories.
 */

import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import type { RawBusiness, ScraperConfig } from './types.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

/** Default scraper configuration */
export const defaultConfig: ScraperConfig = {
  baseUrl: 'https://www.local.ch/fr/q',
  city: 'Genève',
  sectors: [
    'restaurant',
    'dentiste',
    'avocat',
    'architecte',
    'coiffeur',
    'garage',
    'boulangerie',
    'pharmacie',
    'plombier',
    'fiduciaire',
  ],
  maxPerSector: 10,
  useSeed: true,
};

// ---------------------------------------------------------------------------
// Seed data loader
// ---------------------------------------------------------------------------

/**
 * Load the seed dataset of Geneva businesses from the local JSON file.
 */
export async function loadSeedData(): Promise<RawBusiness[]> {
  const seedPath = join(__dirname, 'data', 'seed-geneva.json');
  const raw = await readFile(seedPath, 'utf-8');
  const data: RawBusiness[] = JSON.parse(raw);
  return data;
}

// ---------------------------------------------------------------------------
// Live scraping (stubbed for future use)
// ---------------------------------------------------------------------------

/**
 * Build the search URL for a given sector and city on local.ch.
 *
 * Example: https://www.local.ch/fr/q/Gen%C3%A8ve/restaurant
 */
export function buildSearchUrl(config: ScraperConfig, sector: string): string {
  const cityEncoded = encodeURIComponent(config.city);
  const sectorEncoded = encodeURIComponent(sector);
  return `${config.baseUrl}/${cityEncoded}/${sectorEncoded}`;
}

/**
 * Scrape a single page of results from local.ch.
 *
 * NOTE: This is a placeholder. In production this would:
 *   1. Fetch the HTML with appropriate headers / rate-limiting
 *   2. Parse it with cheerio
 *   3. Extract business cards into RawBusiness objects
 *
 * @param _url - The search URL to scrape
 * @returns An empty array (live scraping not yet implemented)
 */
export async function scrapePage(_url: string): Promise<RawBusiness[]> {
  // TODO: implement with cheerio once we have a stable selector map
  //
  // const response = await fetch(url, {
  //   headers: { 'User-Agent': 'SiteFactory-Prospector/0.1' },
  // });
  // const html = await response.text();
  // const $ = cheerio.load(html);
  //
  // const results: RawBusiness[] = [];
  // $('article.result-item').each((_i, el) => {
  //   results.push({
  //     companyName: $(el).find('.company-name').text().trim(),
  //     sector:      $(el).find('.category').text().trim(),
  //     city:        'Genève',
  //     address:     $(el).find('.address').text().trim(),
  //     phone:       $(el).find('.phone').text().trim(),
  //     email:       $(el).find('.email').text().trim(),
  //     currentWebsite: $(el).find('a.website').attr('href') || undefined,
  //   });
  // });
  // return results;

  console.warn(`[scraper] Live scraping not yet implemented for: ${_url}`);
  return [];
}

// ---------------------------------------------------------------------------
// Main entry point
// ---------------------------------------------------------------------------

/**
 * Fetch prospect data, either from seed file or by live-scraping.
 */
export async function fetchBusinesses(
  config: ScraperConfig = defaultConfig,
): Promise<RawBusiness[]> {
  if (config.useSeed) {
    console.log('[scraper] Loading seed data for', config.city);
    return loadSeedData();
  }

  // Live mode: iterate over sectors and scrape
  console.log('[scraper] Starting live scrape for', config.city);
  const allResults: RawBusiness[] = [];

  for (const sector of config.sectors) {
    const url = buildSearchUrl(config, sector);
    console.log(`[scraper] Scraping sector "${sector}" -> ${url}`);
    const results = await scrapePage(url);
    allResults.push(...results.slice(0, config.maxPerSector));
  }

  return allResults;
}
