export type ServiceCategory = 'web' | 'systems' | 'nfc';

export interface SiteSettings {
  brandName: string;
  tagline: string;
  topbarMessage: string;
  heroEyebrow: string;
  heroTitle: string;
  heroHighlight: string;
  heroDescription: string;
  whatsappNumber: string;
  whatsappDefaultMessage: string;
  contactEmail: string;
  locationText: string;
  facebookUrl: string;
  tiktokUrl: string;
  youtubeUrl: string;
  instagramUrl: string;
  campaignTitle: string;
  campaignDescription: string;
  activeBanner: boolean;
}

export interface ServiceBenefit {
  number: string;
  title: string;
  description: string;
}

export interface ServiceProcessStep {
  step: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
  scope?: 'home' | 'services';
}

export interface ServiceItem {
  id: string;
  slug: string;
  category: ServiceCategory;
  categoryLabel: string;
  shortName: string;
  title: string;
  badge: string;
  summary: string;
  description: string;
  price: number;
  oldPrice?: number;
  currency: string;
  priceNote: string;
  supportDays: number;
  featured: boolean;
  active: boolean;
  position: number;
  features: string[];
  benefits: ServiceBenefit[];
  processSteps: ServiceProcessStep[];
  faqs: FaqItem[];
  relatedSlugs: string[];
}

export interface TestimonialItem {
  id: string;
  clientName: string;
  clientRole: string;
  company: string;
  projectTag: string;
  headline: string;
  quote: string;
  avatarInitials: string;
  avatarTone: 'primary' | 'secondary' | 'accent';
  featured: boolean;
  position: number;
}

export interface BrandItem {
  id: string;
  name: string;
  logoUrl?: string;
  websiteUrl?: string;
  position: number;
}

export interface TeamMember {
  name: string;
  initials: string;
  role: string;
  experience: string;
  bio: string;
  tone: 'primary' | 'secondary';
}

export interface ProcessStepItem {
  number: string;
  title: string;
  description: string;
}

export interface TechItem {
  id: 'angular' | 'astro' | 'tailwind' | 'typescript' | 'javascript' | 'nodejs' | 'nestjs' | 'php';
  label: string;
}

export interface PublicSiteContent {
  settings: SiteSettings;
  services: ServiceItem[];
  testimonials: TestimonialItem[];
  brands: BrandItem[];
  faqs: FaqItem[];
}
