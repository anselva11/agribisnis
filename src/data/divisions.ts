import { BusinessDivision } from '../types';

export const BUSINESS_DIVISIONS: BusinessDivision[] = [
  {
    id: 'agro-processing',
    code: '01',
    title: 'Agro-Industrial Processing',
    headline: 'Agricultural commodity processing and value-added manufacturing.',
    description: 'Operating at the intersection of Indonesian agricultural origin and primary processing. We transform raw harvest commodities through systematic grading, sorting, de-husking, and mechanical separation into stable, intermediate industrial feedstocks.',
    capabilities: [
      'Origin-integrated raw material intake & traceability',
      'Automated high-throughput mechanical de-husking & deshelling',
      'By-product valorization (coir, coconut shell biomass, and kernel meal)',
      'Primary extraction and thermodynamic stabilization'
    ],
    image: 'https://images.unsplash.com/photo-1595974482597-4b8da8879bc5?auto=format&fit=crop&w=1200&q=80',
    targetIndustries: ['Agricultural Commodity Processors', 'Biomass & Renewable Energy', 'Industrial Feedstock Converters']
  },
  {
    id: 'food-ingredients',
    code: '02',
    title: 'Food Ingredients',
    headline: 'Production of coconut-based ingredients and other agricultural food ingredients.',
    description: 'Specializing in the secondary manufacturing of premium, food-grade coconut derivatives. Utilizing sanitary stainless steel processing, ultra-high temperature (UHT) aseptic sterilization, and controlled fluid-bed dehydration to serve international food conglomerates.',
    capabilities: [
      'Multi-stage centrifugal lipid extraction & fractionation',
      'Aseptic UHT homogenization and aseptic bag/drum packaging',
      'Controlled fluid-bed desiccation and granulatory classification',
      'Continuous batch consistency and sensory standardization'
    ],
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=80',
    targetIndustries: ['Multinational Beverage Manufacturers', 'Commercial Bakeries & Confectioneries', 'Plant-Based Dairy Producers', 'Sauce & Seasoning Compounders']
  },
  {
    id: 'global-trading',
    code: '03',
    title: 'Global Trading & Distribution',
    headline: 'Connecting Indonesian industrial products with international buyers and distributors.',
    description: 'Managing international supply chain corridors, ocean freight logistics, customs documentation, and commercial risk mitigation to deliver Indonesian agro-industrial excellence directly to manufacturing hubs worldwide under rigorous Incoterms standards.',
    capabilities: [
      'Comprehensive Incoterms execution (FOB, CFR, CIF, DDP)',
      'Intermodal export logistics from major Indonesian deepwater ports',
      'Standardized international phytosanitary and export compliance',
      'Long-term volume contract hedging and scheduled bulk supply'
    ],
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80',
    targetIndustries: ['Global Ingredient Importers', 'Regional Industrial Distributors', 'Institutional Food Service Giants', 'Specialty Chemical Traders']
  }
];
