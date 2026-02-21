/**
 * Core types for the Site Factory prospector module.
 */

export interface ScoreDetails {
  /** How much this sector typically needs a modern website (0-100) */
  sectorPotential: number;
  /** Inverted quality: a bad or missing site yields a HIGH score (0-100) */
  websiteQuality: number;
  /** Estimated business size / revenue potential (0-100) */
  businessSize: number;
}

export interface Prospect {
  id: string;
  companyName: string;
  sector: string;
  city: string;
  address: string;
  phone: string;
  email: string;
  currentWebsite?: string;
  score: number; // 0-100, higher = more potential
  scoreDetails: ScoreDetails;
  status: 'new' | 'contacted' | 'proposal_sent' | 'won' | 'lost';
}

/** Raw business entry before scoring */
export interface RawBusiness {
  companyName: string;
  sector: string;
  city: string;
  address: string;
  phone: string;
  email: string;
  currentWebsite?: string;
}

/** Configuration for the scraper */
export interface ScraperConfig {
  /** Base URL for local.ch or similar directory */
  baseUrl: string;
  /** Target city */
  city: string;
  /** Sectors to search */
  sectors: string[];
  /** Maximum results per sector */
  maxPerSector: number;
  /** Use seed data instead of live scraping */
  useSeed: boolean;
}

/** Weights for the scoring algorithm */
export interface ScoringWeights {
  sectorPotential: number;
  websiteQuality: number;
  businessSize: number;
}
