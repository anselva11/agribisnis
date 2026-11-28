import React from 'react';
import { PageId } from '../types';
import { PageHero } from '../components/common/PageHero';
import { SectionHeader } from '../components/common/SectionHeader';
import stainlessImg from '../assets/Stainless.jpg';
import laboImg from '../assets/Labo.png';
import fillingImg from '../assets/Filling.png';
import { 
  Sprout, 
  Cpu, 
  FlaskConical, 
  ShieldCheck, 
  Ship, 
  ArrowRight,
  CheckCircle2,
  PackageCheck,
  Thermometer,
  Layers
} from 'lucide-react';

interface BusinessPageProps {
  onNavigate: (page: PageId) => void;
  onOpenInquire: () => void;
}

export const BusinessPage: React.FC<BusinessPageProps> = ({ onNavigate, onOpenInquire }) => {
  const sections = [
    {
      id: 'sourcing',
      number: '01',
      title: 'Agricultural Raw Material Sourcing',
      badge: 'Origin Integration',
      subtitle: 'Securing prime Indonesian coconuts through responsible farm-gate partnerships.',
      description: 'The foundation of high-grade agro-industrial ingredients is raw material freshness and maturity. Agrinusa Industries coordinates direct procurement with smallholder farmers and agricultural cooperatives across Indonesia’s most fertile coastal coconut belts.',
      points: [
        'Rigorous selection of 11-to-12 month mature coconuts optimized for lipid extraction and natural sugars.',
        'Short transit intervals between harvesting and primary de-husking to curb free fatty acid (FFA) development.',
        'Direct, transparent farm-gate purchasing supporting community livelihoods and ethical supply traceability.'
      ],
      image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=1200&q=80',
      icon: Sprout
    },
    {
      id: 'processing',
      number: '02',
      title: 'Industrial Processing',
      badge: 'Mechanical Engineering',
      subtitle: 'High-throughput mechanical separation and primary kernel processing.',
      description: 'Upon arrival at processing facilities, raw coconuts undergo automated de-husking, de-shelling, paring, and washing under sanitary continuous water flumes. Modern mechanical equipment ensures maximum kernel meat recovery while separating husks and shells for biomass valorization.',
      points: [
        'Automated mechanical de-shelling lines minimizing kernel bruising and contamination.',
        'Continuous paring systems ensuring complete removal of brown testa for pristine white endosperm.',
        'High-pressure multi-stage washing with ozonated food-grade water before extraction.'
      ],
      image: stainlessImg,
      icon: Cpu
    },
    {
      id: 'manufacturing',
      number: '03',
      title: 'Food Ingredients Manufacturing',
      badge: 'Secondary Processing',
      subtitle: 'Aseptic liquid extraction, homogenization, and fluid-bed desiccation.',
      description: 'Transforming fresh coconut meat into shelf-stable industrial ingredients requires advanced chemical engineering and thermodynamics. Our secondary processing lines utilize multi-stage screw expellers, micro-filtration, centrifugal clarification, and ultra-high-temperature (UHT) sterilization.',
      points: [
        'Aseptic UHT processing maintaining fresh aroma without artificial preservatives or emulsifiers.',
        'Two-stage high-pressure homogenization for ultra-stable oil-in-water lipid emulsions.',
        'Fluidized-bed steam desiccation yielding uniform fine and medium shreds with controlled moisture (<3.0%).'
      ],
      image: fillingImg,
      icon: Layers
    },
    {
      id: 'qa',
      number: '04',
      title: 'Product Development & Quality Assurance',
      badge: 'Analytical Discipline',
      subtitle: 'Comprehensive analytical testing across chemical, physical, and microbiological parameters.',
      description: 'Quality is not an afterthought; it is integrated into every critical control point (CCP). Our laboratory protocols verify fat content, free fatty acid percentages, pH, microbiological sterility, and sensory profiles for every production batch before release.',
      points: [
        'In-house analytical testing: GC-MS fatty acid profiling, automated titration, and spectrophotometry.',
        'Zero-tolerance microbiological monitoring: strict pathogen screening (Salmonella, E. coli, Listeria).',
        'Standardized technical documentation: Certificates of Analysis (COA) issued with full traceability.'
      ],
      image: laboImg,
      icon: FlaskConical
    },
    {
      id: 'export',
      number: '05',
      title: 'Export & Global Logistics',
      badge: 'Supply Chain Execution',
      subtitle: 'Cold-chain, aseptic bulk containers, and ocean shipping to international manufacturing hubs.',
      description: 'Connecting Indonesian agro-industry to global buyers demands meticulous logistics management. We provide industrial-scale packaging from 20kg aseptic bag-in-box cartons to 200kg steel drums and 1,000L IBC totes, accompanied by complete export documentation.',
      points: [
        'Compliance with international Incoterms (FOB, CFR, CIF) from major Indonesian international ports.',
        'Certified food-grade aseptic liners with extreme oxygen and moisture barrier properties.',
        'Container moisture control and thermal blanket lining for long-distance maritime freight stability.'
      ],
      image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80',
      icon: Ship
    }
  ];

  return (
    <div className="w-full">
      <PageHero
        badge="Operating Scope"
        title="Our Integrated Agro-Industrial Business"
        description="From responsible plantation sourcing to advanced manufacturing and global containerized distribution, AGRINUSA operates a disciplined end-to-end value chain."
        image="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1600&q=80"
        currentPage="Our Business"
        onNavigateHome={() => onNavigate('home')}
      />

      {/* Process Flow Overview Ribbon */}
      <section className="bg-forest-950 text-white py-12 border-b border-forest-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-gold uppercase tracking-[0.2em] text-xs font-semibold">
              End-To-End Agro-Industrial Value Chain
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl text-white mt-1">
              Five Disciplined Operational Pillars
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {sections.map((sec, idx) => {
              const Icon = sec.icon;
              return (
                <a
                  key={sec.id}
                  href={`#${sec.id}`}
                  className="p-4 bg-forest-900/60 border border-forest-800 hover:border-gold transition-colors text-left group"
                >
                  <div className="flex items-center justify-between text-gold mb-3 font-mono text-xs">
                    <span>{sec.number}</span>
                    <Icon className="w-4 h-4 text-gold group-hover:scale-110 transition-transform" />
                  </div>
                  <h3 className="font-serif text-sm font-medium text-white group-hover:text-gold transition-colors">
                    {sec.title}
                  </h3>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* Detailed Editorial Sections */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
          {sections.map((sec, idx) => {
            const isEven = idx % 2 === 1;
            const Icon = sec.icon;
            return (
              <div
                key={sec.id}
                id={sec.id}
                className="scroll-mt-32 pt-8 border-t border-charcoal-border/70 first:border-t-0 first:pt-0"
              >
                <div className={`grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center ${
                  isEven ? 'lg:flex-row-reverse' : ''
                }`}>
                  
                  {/* Text Column */}
                  <div className={`lg:col-span-6 space-y-6 ${isEven ? 'lg:order-2' : 'lg:order-1'}`}>
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs text-gold-dark font-bold bg-ivory px-2.5 py-1 border border-charcoal-border">
                        Pillar {sec.number}
                      </span>
                      <span className="text-xs uppercase tracking-widest text-agri font-semibold">
                        {sec.badge}
                      </span>
                    </div>

                    <h2 className="font-serif text-3xl sm:text-4xl text-forest-950 leading-tight">
                      {sec.title}
                    </h2>

                    <p className="text-base text-gold-dark font-medium">
                      {sec.subtitle}
                    </p>

                    <p className="text-sm sm:text-base text-charcoal-muted leading-relaxed">
                      {sec.description}
                    </p>

                    <div className="space-y-3 pt-2">
                      {sec.points.map((pt, pIdx) => (
                        <div key={pIdx} className="flex items-start gap-3">
                          <CheckCircle2 className="w-4 h-4 text-agri shrink-0 mt-0.5" />
                          <span className="text-xs sm:text-sm text-charcoal leading-relaxed">
                            {pt}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="pt-4">
                      <button
                        onClick={onOpenInquire}
                        className="px-6 py-2.5 bg-forest hover:bg-forest-800 text-white text-xs uppercase tracking-wider font-semibold transition-colors inline-flex items-center gap-2"
                      >
                        <span>Inquire Regarding This Capability</span>
                        <ArrowRight className="w-3.5 h-3.5 text-gold" />
                      </button>
                    </div>
                  </div>

                  {/* Image Column */}
                  <div className={`lg:col-span-6 ${isEven ? 'lg:order-1' : 'lg:order-2'}`}>
                    <div className="relative border border-charcoal-border shadow-corporate overflow-hidden bg-forest-950">
                      <img
                        src={sec.image}
                        alt={sec.title}
                        className="w-full h-[400px] sm:h-[480px] object-cover filter brightness-[0.92]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-forest-950/70 via-transparent to-transparent" />
                      <div className="absolute bottom-5 left-5 right-5 p-4 bg-forest-950/85 backdrop-blur-sm border-l-2 border-gold text-xs text-ivory/90">
                        <span className="text-gold font-semibold uppercase tracking-wider block mb-0.5">
                          Operational Focus: {sec.badge}
                        </span>
                        Standardized operational workflows maintaining product consistency for industrial customers.
                      </div>
                    </div>
                  </div>

                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Corporate Quality Banner */}
      <section className="py-16 bg-ivory border-t border-charcoal-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <SectionHeader
            badge="Customer Stewardship"
            title="Tailored B2B Supply Agreements"
            subtitle="We structure commercial volume contracts, scheduled container shipments, and tailored ingredient formulations directly with global procurement managers."
            alignment="center"
          />
          <button
            onClick={() => onNavigate('products')}
            className="px-8 py-3.5 bg-forest hover:bg-forest-800 text-white text-xs font-semibold uppercase tracking-widest transition-colors inline-flex items-center gap-2 shadow-sm"
          >
            <span>Review Product Specifications</span>
            <ArrowRight className="w-4 h-4 text-gold" />
          </button>
        </div>
      </section>
    </div>
  );
};
