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
