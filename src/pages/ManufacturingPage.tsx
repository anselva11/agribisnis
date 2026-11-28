import React from 'react';
import { PageId } from '../types';
import { PageHero } from '../components/common/PageHero';
import { SectionHeader } from '../components/common/SectionHeader';
import stainlessImg from '../assets/Stainless.jpg';
import laboImg from '../assets/Labo.png';
import fillingImg from '../assets/Filling.png';
import { 
  Factory, 
  FlaskConical, 
  ShieldCheck, 
  Warehouse, 
  Cog, 
  RotateCcw, 
  CheckCircle2,
  ThermometerSnowflake,
  ClipboardCheck
} from 'lucide-react';

interface ManufacturingPageProps {
  onNavigate: (page: PageId) => void;
  onOpenInquire: () => void;
}

export const ManufacturingPage: React.FC<ManufacturingPageProps> = ({ onNavigate, onOpenInquire }) => {
  const facilityPillars = [
    {
      title: 'Stainless Steel Processing Circuits',
      subtitle: 'Sanitary Food-Grade Engineering',
      desc: 'All product contact surfaces are constructed from certified 304 and 316L stainless steel. Automated Clean-in-Place (CIP) systems sanitize piping, homogenization chambers, and aseptic holding tanks between production cycles, eliminating biofilm accumulation and microbiological cross-contamination.',
      image: stainlessImg,
      icon: Factory
    },
    {
      title: 'Quality Assurance & Analytical Laboratories',
      subtitle: 'Physical, Chemical & Microbiological Validation',
      desc: 'Our dedicated quality control laboratory monitors critical parameters at every stage of the manufacturing cycle. From incoming raw coconut brix and maturity tests to gas chromatography for lauric acid verification and 48-hour incubation plates for total bacterial counts.',
      image: laboImg,
      icon: FlaskConical
    },
    {
      title: 'Aseptic Filling & Enclosed Packaging Lines',
      subtitle: 'Hermetic Isolation from Ambient Air',
      desc: 'Liquid coconut derivatives are processed under ultra-high-temperature (UHT) regimens and pumped into sterile isolation chambers for filling into multi-barrier bags and steel drums. Completely sealed handling prevents oxidative rancidity and maintains commercial sterility.',
      image: fillingImg,
      icon: ShieldCheck
    },
    {
      title: 'Warehousing & Cold-Chain Management',
      subtitle: 'Climate-Monitored Inventory Storage',
      desc: 'Finished goods are palletized, stretch-wrapped, and staged in segregated ambient or temperature-controlled warehouses. Digital batch tracking ensures strict First-In First-Out (FIFO) dispatch, full container moisture control, and container sealing before port transit.',
      image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1000&q=80',
      icon: Warehouse
    }
  ];

  const processFlow = [
    { step: '01', stage: 'Raw Material Intake & Sorting', detail: 'Visual grading, maturity assessment (11-12 months), and rejection of cracked or unripe coconuts.' },
    { step: '02', stage: 'De-husking & De-shelling', detail: 'Automated mechanical splitting, husk separation for biomass, and clean kernel extraction.' },
    { step: '03', stage: 'Paring & Ozonated Washing', detail: 'Removal of outer brown testa skin followed by sanitized triple-stage water wash.' },
    { step: '04', stage: 'Milling & Liquid Extraction', detail: 'Mechanical twin-screw pressing under chilled conditions to extract primary emulsion.' },
    { step: '05', stage: 'Centrifugation & Filtration', detail: 'Separation of solids, precise lipid percentage standardization, and multi-stage filtration.' },
    { step: '06', stage: 'Thermal Sterilization & Packing', detail: 'Aseptic UHT flash treatment, high-pressure homogenization, and enclosed vacuum packaging.' }
  ];

  return (
    <div className="w-full">
      <PageHero
        badge="Engineering & Quality"
        title="Manufacturing & Facilities"
        description="Our manufacturing approach is built around operational discipline, product consistency, quality assurance, and efficient agricultural processing."
        image={fillingImg}
        currentPage="Manufacturing & Facilities"
        onNavigateHome={() => onNavigate('home')}
      />

      {/* Core Manufacturing Philosophy */}
      <section className="py-20 lg:py-24 bg-white border-b border-charcoal-border/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <SectionHeader
              badge="Discipline & Consistency"
              title="Operational Discipline Across Every Stage"
              subtitle="AGRINUSA INDUSTRIES approaches agro-industrial processing as a disciplined science. By combining rigorous hygiene protocols with modern mechanical extraction, we deliver consistent B2B ingredients that meet international food safety requirements."
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
            {facilityPillars.map((pillar, i) => {
              const Icon = pillar.icon;
              return (
                <div 
                  key={i}
                  className="bg-ivory border border-charcoal-border overflow-hidden flex flex-col justify-between shadow-sm hover:border-gold transition-colors"
                >
                  <div className="h-64 overflow-hidden relative bg-forest-950">
                    <img
                      src={pillar.image}
                      alt={pillar.title}
                      className="w-full h-full object-cover filter brightness-[0.95]"
                    />
                    <div className="absolute top-4 left-4 bg-forest-950/85 text-gold text-xs px-3 py-1 font-mono uppercase tracking-wider border border-gold/40">
                      Manufacturing Focus
                    </div>
                  </div>

                  <div className="p-6 sm:p-8 space-y-3">
                    <div className="flex items-center gap-2 text-agri text-xs font-semibold uppercase tracking-widest">
                      <Icon className="w-4 h-4" />
                      <span>{pillar.subtitle}</span>
                    </div>
                    <h3 className="font-serif text-2xl text-forest-950">
                      {pillar.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-charcoal-muted leading-relaxed">
                      {pillar.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process Flow Diagram / Schematic */}
      <section className="py-20 lg:py-28 bg-ivory border-b border-charcoal-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Process Engineering"
            title="Standard Processing Sequence"
            subtitle="A systematic six-stage industrial workflow designed to preserve natural fatty acid profiles while maintaining sterility."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
            {processFlow.map((step) => (
              <div 
                key={step.step}
                className="bg-white p-6 border-t-2 border-gold border-x border-b border-charcoal-border space-y-3 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-forest bg-ivory px-2 py-0.5 border border-charcoal-border">
                    Stage {step.step}
                  </span>
                  <CheckCircle2 className="w-4 h-4 text-agri" />
                </div>
                <h4 className="font-serif text-lg text-forest-950 font-medium">
                  {step.stage}
                </h4>
                <p className="text-xs text-charcoal-muted leading-relaxed">
                  {step.detail}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 p-4 bg-white border border-charcoal-border text-xs text-charcoal-muted flex items-center gap-3">
            <ClipboardCheck className="w-5 h-5 text-gold-dark shrink-0" />
            <span>Note on Quality Benchmarks: Operations follow internationally accepted food safety frameworks (HACCP principles, Good Manufacturing Practice / GMP). Specific certifications and operational data are verified per facility during formal B2B customer onboarding.</span>
          </div>
        </div>
      </section>

      {/* Industrial Inquiry CTA */}
      <section className="py-16 bg-forest-950 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <span className="text-gold uppercase tracking-[0.2em] text-xs font-semibold">
              Quality Audit & Facility Inquiries
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl text-white mt-1">
              Request Technical Verification or Audit Information
            </h3>
          </div>
          <button
            onClick={onOpenInquire}
            className="px-6 py-3 bg-gold hover:bg-gold-light text-forest-950 font-semibold text-xs uppercase tracking-widest transition-colors shrink-0"
          >
            Contact Technical Desk
          </button>
        </div>
      </section>
    </div>
  );
};
