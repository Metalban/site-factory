/**
 * Types for the Site Factory generator module.
 */

// Re-export SiteData from templates
export interface SiteData {
  companyName: string;
  tagline: string;
  description: string;
  services: Array<{
    title: string;
    description: string;
    icon?: string;
  }>;
  contact: {
    address: string;
    phone: string;
    email: string;
  };
  primaryColor: string;
  secondaryColor: string;
}

// Re-export Prospect types from prospector
export interface ScoreDetails {
  sectorPotential: number;
  websiteQuality: number;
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
  score: number;
  scoreDetails: ScoreDetails;
  status: 'new' | 'contacted' | 'proposal_sent' | 'won' | 'lost';
}

/** Template style variant */
export type TemplateStyle = 'modern' | 'corporate' | 'creative';

/** Color palette for a template */
export interface ColorPalette {
  primaryColor: string;
  secondaryColor: string;
}

/** Generated content for a sector */
export interface SectorContent {
  taglines: string[];
  description: string;
  services: Array<{
    title: string;
    description: string;
    icon: string;
  }>;
}

/** Proposal manifest linking a prospect to its generated proposals */
export interface ProposalManifest {
  prospectId: string;
  companyName: string;
  sector: string;
  city: string;
  score: number;
  generatedAt: string;
  proposals: Array<{
    file: string;
    template: TemplateStyle;
    tagline: string;
  }>;
}
