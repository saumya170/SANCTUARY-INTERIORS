export type ProjectCategory = 'All' | 'Residential' | 'Villas' | 'Apartments' | 'Commercial' | 'Hospitality';

export interface ProjectSpec {
  area: string;
  location: string;
  year: string;
  scope: string;
  style: string;
}

export interface Project {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  location: string;
  style: string;
  year: string;
  area: string;
  heroImage: string;
  summary: string;
  clientRequirement: string;
  designChallenge: string;
  designConcept: string;
  materials: string[];
  colorPalette: { name: string; hex: string }[];
  lightingStrategy: string;
  furnitureSelection: string;
  result: string;
  galleryImages: { url: string; caption: string; isWide?: boolean }[];
  specs: ProjectSpec;
}

export interface Service {
  id: string;
  number: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  image: string;
  keyHighlights: string[];
  deliverables: string[];
}

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  location: string;
  projectType: string;
  image?: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  tagline: string;
  description: string;
  deliverables: string[];
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category?: string;
}

export interface StudioBenefit {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface InspirationTile {
  id: string;
  title: string;
  category: string;
  image: string;
  likes: number;
}

export interface ContactFormData {
  fullName: string;
  email: string;
  phone: string;
  city: string;
  projectType: string;
  approxArea: string;
  budgetRange: string;
  message: string;
}

export interface StyleQuizAnswers {
  vibe?: string;
  spaceType?: string;
  palette?: string;
  priority?: string;
}
