export type PageId = 
  | 'home'
  | 'about'
  | 'organization'
  | 'business'
  | 'products'
  | 'manufacturing'
  | 'sustainability'
  | 'markets'
  | 'news'
  | 'contact';

export interface Product {
  id: string;
  name: string;
  localName?: string;
  category: 'Coconut Derivatives' | 'Food Ingredients' | 'Industrial Fats & Oils' | 'Agro-Biomass & Energy' | 'Agricultural Commodities';
  tagline: string;
  description: string;
  applications: string[];
  specs: {
    fatContent?: string;
    moisture?: string;
    ffa?: string; // Free Fatty Acids
    ph?: string;
    shelfLife?: string;
    appearance?: string;
    flavorAroma?: string;
    calorificValue?: string;
    ashContent?: string;
    purityIcumsa?: string;
    proteinGluten?: string;
  };
  packaging: string[];
  image: string;
  b2bHighlight: string;
}

export interface BusinessDivision {
  id: string;
  code: string;
  title: string;
  headline: string;
  description: string;
  capabilities: string[];
  image: string;
  targetIndustries: string[];
}

export interface NewsArticle {
  id: string;
  title: string;
  date: string;
  category: 'Corporate' | 'Industrial Operations' | 'Sustainability' | 'Market Brief';
  summary: string;
  content: string[];
  readTime: string;
  image: string;
}

export interface TargetMarket {
  region: string;
  code: string;
  focus: string;
  status: 'Strategic Focus' | 'Target Expansion Market' | 'Commercial Inquiry Stage';
  portsOfEntry: string[];
  primaryDemand: string[];
  description: string;
}
