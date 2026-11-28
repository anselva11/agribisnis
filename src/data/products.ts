import { Product } from '../types';
import vcoImg from '../assets/Products/VCO.png';
import kelapaParutImg from '../assets/Products/Kelapa Parut.png';
import gulaMerahImg from '../assets/Products/Gula Merah.png';
import briketKelapaImg from '../assets/Products/Briket Kelapa.png';
import gulaPasirImg from '../assets/Products/Gula Pasir.png';
import tepungTeriguImg from '../assets/Products/Tepung Terigu.png';

export const PRODUCTS: Product[] = [
  {
    id: 'virgin-coconut-oil',
    name: 'Virgin Coconut Oil (VCO)',
    localName: 'Minyak Kelapa Murni (VCO)',
    category: 'Industrial Fats & Oils',
    tagline: 'Cold-Pressed, Centrifuged High-Lauric Agro-Industrial Oil',
    description: 'Extracted from fresh Indonesian mature coconut kernels without chemical bleaching, deodorization, or high-heat refining. Retains exceptional natural concentrations of lauric acid (C12:0 ≥ 49%) and medium-chain fatty acids (MCTs), delivering unmatched oxidative stability and purity for industrial food, cosmetic, and nutraceutical manufacturers.',
    applications: [
      'Nutraceuticals, MCT Formulations & Dietary Supplements',
      'High-Grade Cosmetic, Skincare & Soap Formulations',
      'Specialty Functional Food & Organic Confectionery',
      'Pharmaceutical Excipient & Active Carrier Lipids'
    ],
    specs: {
      fatContent: '99.9% Pure Coconut Lipids (Lauric Acid ≥ 49.5%)',
      moisture: 'Max 0.10%',
      ffa: 'Max 0.10% (as Lauric Acid)',
      shelfLife: '24 Months in dark, climate-monitored storage',
      appearance: 'Crystal clear liquid above 24°C; solid pristine white below 24°C',
      flavorAroma: 'Delicate, mild natural coconut aroma; completely free of rancidity'
    },
    packaging: [
      '20L Food-Grade Sealed Jerry Cans',
      '190kg / 200L High-Density Polyethylene & Steel Drums',
      '1,000L Food-Grade Intermediate Bulk Containers (IBC)',
      'Flexitanks (21 - 24 Metric Tons) for bulk ocean vessel transit'
    ],
    image: vcoImg,
    b2bHighlight: 'Produced via hygienic centrifugal mechanical separation ensuring 0% trans-fat and non-hydrogenated purity.'
  },
  {
    id: 'desiccated-coconut',
    name: 'Desiccated Coconut',
    localName: 'Kelapa Parut Kering',
    category: 'Food Ingredients',
    tagline: 'Dehydrated Pure Shredded Kernel for Industrial Processing',
    description: 'Hygienically prepared from the pure white endosperm of freshly harvested mature coconuts. Milled, sterilized, air-dried under controlled thermodynamic regimes, and precision-sifted into uniform particle sizes. Available in High-Fat and Medium/Fine grades for global commercial bakery, confectionery, and snack manufacturing.',
    applications: [
      'Industrial Biscuit, Cookie & Granola Manufacturing',
      'Chocolate Enrobing, Truffle Coatings & Confectionery Centers',
      'Cereal & Nutritional Bar Extrusion Formulations',
      'Bakery Premixes & Commercial Foodservice Preparation'
    ],
    specs: {
      fatContent: 'High Fat: ≥ 65% | Medium/Fine: 50% - 60%',
      moisture: 'Max 3.0%',
      ffa: 'Max 0.15% (as Lauric Acid)',
      shelfLife: '12 - 18 Months (stored in dry, cool conditions)',
      appearance: 'Pristine clean white to light ivory shredded granules',
      flavorAroma: 'Crisp, natural sweet coconut taste, clean and free of off-odors'
    },
    packaging: [
      '25kg Multi-ply Kraft Paper Bags with polyethylene inner barrier',
      '50kg Polypropylene Woven Bags with heavy-gauge PE liner',
      'Bulk 500kg / 1,000kg Flexible Intermediate Bulk Containers (Big Bags)'
    ],
    image: kelapaParutImg,
    b2bHighlight: 'Strict zero-pathogen protocol: Salmonella negative in 375g, E. coli negative, zero artificial bleaching.'
  },
  {
    id: 'gula-merah',
    name: 'Coconut Palm Sugar',
    localName: 'Gula Merah / Gula Semut Kelapa',
    category: 'Agricultural Commodities',
    tagline: 'Unrefined Low-Glycemic Natural Coconut Blossom Sweetener',
    description: 'Sustainably tapped from the fragrant inflorescence (blossom nectar) of Indonesian coconut palms. Slowly evaporated, crystallized, and granulated into fine, free-flowing golden-brown crystals. Retains natural potassium, zinc, iron, and a naturally low glycemic index (~35), making it the premier clean-label sweetener for global food and beverage innovators.',
    applications: [
      'Clean-Label Commercial Beverage Bottling & Coffee Specialties',
      'Industrial Bakery, Artisanal Granola & Confectionery Compounding',
      'Savory Sauces, Asian Culinary Bases & Barbecue Glazes',
      'Functional Nutrition & Organic Health Food Formulations'
    ],
    specs: {
      purityIcumsa: '100% Pure Coconut Blossom Nectar (Granulated)',
      moisture: 'Max 2.0% - 2.5%',
      ph: '6.0 - 7.0',
      shelfLife: '24 Months (dry ambient storage in sealed barriers)',
      appearance: 'Uniform golden to rich caramel brown fine granules (16 - 20 mesh)',
      flavorAroma: 'Warm caramel, mild butterscotch aroma without burnt notes'
    },
    packaging: [
      '25kg Multi-wall Kraft Bags with food-grade inner PE barrier',
      '10kg / 20kg Heavy-Duty Export Master Cartons',
      '500kg Bulk Big Bags for automated continuous dosing'
    ],
    image: gulaMerahImg,
    b2bHighlight: 'Direct origin harvesting supporting rural smallholder tappers; low GI and unrefined whole-food purity.'
  },
  {
    id: 'briket-kelapa',
    name: 'Coconut Shell Charcoal Briquettes',
    localName: 'Briket Arang Kelapa',
    category: 'Agro-Biomass & Energy',
    tagline: 'High-Calorific, Eco-Friendly Sustainable Coconut Biomass',
    description: 'Engineered entirely from 100% valorized Indonesian coconut shells through disciplined pyrolysis, carbonization, and high-pressure extrusion. Yields ultra-dense cubes with high calorific heat (>7,200 kcal/kg), odorless combustion, zero smoke, and exceptionally low ash content (<2.5%), making it the international export benchmark for shisha/hookah and specialized industrial thermal applications.',
    applications: [
      'Premium International Shisha / Hookah Export Markets (Middle East, Europe, Americas)',
      'High-Temperature Barbecue & Smokeless Culinary Grilling',
      'Specialized Industrial Metallurgy & Activated Carbon Feedstock',
      'Eco-Friendly Renewable Clean Solid Bio-Energy'
    ],
    specs: {
      calorificValue: '≥ 7,200 - 7,500 kcal/kg',
      ashContent: 'Max 2.0% - 2.5% (Natural white/light grey ash)',
      moisture: 'Max 5.0% - 6.0%',
      shelfLife: 'Indefinite (when stored in dry conditions)',
      appearance: 'Dense, precision-cut matte black uniform cubes / flats',
      flavorAroma: '100% Odorless and smokeless during sustained combustion (120+ mins)'
    },
    packaging: [
      '1kg Inner Box with food-grade plastic wrap, 10kg Master Export Carton',
      '10kg / 20kg Heavy-Duty Corrugated Master Export Cartons',
      'Custom OEM private labeling & palletized containerized stuffing'
    ],
    image: briketKelapaImg,
    b2bHighlight: 'Zero chemical accelerants, 100% natural organic tapioca binder, long burn duration exceeding 120 minutes.'
  },
  {
    id: 'gula-pasir',
    name: 'Industrial Refined Sugar',
    localName: 'Gula Pasir Industri',
    category: 'Agricultural Commodities',
    tagline: 'Standardized High-Purity Granulated Cane Sugar (ICUMSA 45)',
    description: 'High-purity crystalline sucrose manufactured through state-of-the-art multi-stage cane juice clarification, vacuum evaporation, and continuous crystallization. Characterized by pristine sparkling white transparency, uniform grain distribution, and ultra-low ICUMSA color rating, formulated specifically for continuous-feed industrial food and beverage production lines.',
    applications: [
      'Large-Scale Carbonated Soft Drinks & RTD Beverage Bottling',
      'Commercial Confectionery, Hard Candies & Chocolate Mass',
      'Industrial Dairy Products, Sweetened Condensed Milk & Ice Cream',
      'Bakery Doughs, Syrups & Pharmaceutical Liquid Formulations'
    ],
    specs: {
      purityIcumsa: 'ICUMSA 45 RBU (Max 45 attenuation units)',
      moisture: 'Max 0.04%',
      fatContent: '0.0%',
      shelfLife: '24 Months in dry warehouse conditions (RH < 65%)',
      appearance: 'Sparkling brilliant white free-flowing uniform crystals',
      flavorAroma: 'Clean, neutral sweet taste without secondary odor'
    },
    packaging: [
      '50kg Polypropylene Woven Bags with inner polyethylene moisture liner',
      '1,000kg Flexible Intermediate Bulk Containers (FIBC Big Bags)',
      'Bulk Containerized Liner Bags for pneumatic factory discharge'
    ],
    image: gulaPasirImg,
    b2bHighlight: 'Stringent polarization (Pol ≥ 99.8°Z) and zero sulfur residues, ensuring crystal clarity in liquid solutions.'
  },
  {
    id: 'tepung-terigu',
    name: 'Industrial Wheat Flour',
    localName: 'Tepung Terigu Industri',
    category: 'Agricultural Commodities',
    tagline: 'Precision-Milled Food Flour for High-Throughput Processing',
    description: 'Milled from selected hard and soft wheat varietals using advanced multi-break roller mills and plan-sifters. Standardized across high-protein (bread/noodles), medium-protein (all-purpose/pastry), and low-protein (biscuits/wafers) fractions to provide consistent gluten matrix development, water absorption, and rheological stability.',
    applications: [
      'Commercial Instant Noodle & Fresh Ramen Production Lines',
      'Industrial Automated Bakery, Sliced Bread & Bun Manufacturing',
      'Biscuits, Crackers, Wafers & Batter Mix Coating Systems',
      'Commercial Foodservice Premixes & Snack Extrusion'
    ],
    specs: {
      proteinGluten: 'High Protein: 12.5% - 14.0% | Medium: 10.5% - 11.5%',
      moisture: 'Max 14.0%',
      ashContent: 'Max 0.55% - 0.65%',
      shelfLife: '12 Months in dry, ventilated, pest-controlled storage',
      appearance: 'Fine, silky, free-flowing ivory-white flour',
      flavorAroma: 'Fresh, clean, typical cereal wheat aroma'
    },
    packaging: [
      '25kg Multi-ply Paper Bags with moisture barrier',
      '50kg Polypropylene Bags with internal food-grade liner',
      'Bulk Pneumatic Road Tankers / Bulk Container Liners'
    ],
    image: tepungTeriguImg,
    b2bHighlight: 'Custom farinograph rheology and falling number standardization for automated continuous conveyor bakeries.'
  }
];
