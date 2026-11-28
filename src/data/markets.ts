import { TargetMarket } from '../types';

export const TARGET_MARKETS: TargetMarket[] = [
  {
    region: 'Asia Pacific',
    code: 'APAC',
    focus: 'High-Growth Food & Beverage Manufacturing Hubs',
    status: 'Strategic Focus',
    portsOfEntry: ['Singapore (Port of Singapore)', 'Shanghai / Ningbo (China)', 'Yokohama / Tokyo (Japan)', 'Busan (South Korea)', 'Port Klang (Malaysia)'],
    primaryDemand: ['Aseptic Coconut Milk for RTD Beverages', 'Desiccated Coconut for Confectionery & Bakery', 'Industrial Coconut Oil for Food Service'],
    description: 'Rapidly expanding commercial consumption of coconut-based dairy alternatives, functional beverages, and processed bakery goods across East and Southeast Asian urban corridors.'
  },
  {
    region: 'Europe',
    code: 'EU',
    focus: 'Plant-Based Nutrition, Clean-Label & Organic Formulations',
    status: 'Target Expansion Market',
    portsOfEntry: ['Rotterdam (Netherlands)', 'Hamburg (Germany)', 'Antwerp-Bruges (Belgium)', 'Le Havre (France)'],
    primaryDemand: ['Aseptic Coconut Cream (High-Fat)', 'Cold-Pressed Virgin Coconut Oil (VCO)', 'Clean-label Desiccated Coconut with Zero Additives'],
    description: 'Sophisticated industrial food compounders and plant-based dairy manufacturers requiring strict adherence to contaminant tolerances, sustainability verifications, and pesticide residue ceilings.'
  },
  {
    region: 'Middle East',
    code: 'MENA',
    focus: 'Traditional Culinary, Bakery & Food Processing Consortia',
    status: 'Target Expansion Market',
    portsOfEntry: ['Jebel Ali / Dubai (UAE)', 'Dammam / King Abdulaziz (Saudi Arabia)', 'Jeddah Islamic Port', 'Doha (Qatar)'],
    primaryDemand: ['High-Fat Desiccated Coconut (Medium & Fine Granules)', 'Bulk Coconut Milk for Foodservice Consortia', 'Coconut Cooking Fats'],
    description: 'High per-capita utilization in regional confectioneries, commercial flatbreads, and traditional sweets manufacturing, coupled with strategic logistics re-export nodes in GCC territories.'
  },
  {
    region: 'North America',
    code: 'NA',
    focus: 'Functional Beverages, Natural Specialty & CPG Formulations',
    status: 'Target Expansion Market',
    portsOfEntry: ['Los Angeles / Long Beach (USA)', 'New York / New Jersey (USA)', 'Savannah (USA)', 'Vancouver (Canada)'],
    primaryDemand: ['Virgin Coconut Oil (VCO) for Nutraceutical & Cosmetics', 'Coconut Water Concentrate for Sports Hydration', 'Aseptic Bulk Liquid Coconut Bases'],
    description: 'Expanding industrial appetite among mainstream food brands, sports nutrition enterprises, and cosmetic formulators seeking reliable Indonesian primary origin partnerships.'
  }
];

export const INDONESIAN_EXPORT_HUBS = [
  { name: 'Tanjung Priok, Jakarta', type: 'Primary Deepwater Container Terminal', connectivity: 'Direct ocean carrier calls to APAC, Europe & Transpacific corridors' },
  { name: 'Tanjung Perak, Surabaya', type: 'Eastern Archipelago Consolidated Terminal', connectivity: 'Inter-island feeder consolidation and direct regional departures' },
  { name: 'Pelabuhan Belawan, Medan', type: 'Sumatra Industrial Gateway', connectivity: 'Strategic Malacca Strait transit access for rapid regional shipping' },
  { name: 'Bitung Port, North Sulawesi', type: 'Pacific Rim Direct Hub', connectivity: 'Proximate deepwater corridor serving major coconut agricultural heartlands' }
];
