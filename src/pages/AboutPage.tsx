import React from 'react';
import { PageId } from '../types';
import { PageHero } from '../components/common/PageHero';
import { SectionHeader } from '../components/common/SectionHeader';
import { 
  Target, 
  Compass, 
  ShieldCheck, 
  Award, 
  Users, 
  Layers, 
  TrendingUp, 
  CheckCircle,
  Building2,
  Calendar
} from 'lucide-react';

interface AboutPageProps {
  onNavigate: (page: PageId) => void;
  onOpenInquire: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate, onOpenInquire }) => {
  const corporateValues = [
    {
      title: 'Industrial Rigor & Operational Discipline',
      description: 'We believe that manufacturing excellence stems from adherence to stringent standard operating procedures, technical precision, and zero-compromise sanitary controls across all processing circuits.'
    },
    {
      title: 'Integrity of Agricultural Origin',
      description: 'We uphold absolute respect for Indonesian agricultural provenance, ensuring honest farm-gate economics, full batch traceability, and genuine partnership with regional smallholder producers.'
    },
    {
      title: 'Consistency & Customer Stewardship',
      description: 'International food manufacturing requires uninterrupted reliability. We treat contractual specifications as immutable covenants, delivering consistent physical, chemical, and sensory parameters.'
    },
    {
      title: 'Responsible Growth & Resource Circularity',
      description: 'Long-term corporate value creation requires environmental stewardship. We commit to continuous resource utilization, waste reduction, and sustainable downstream innovation.'
    }
  ];

  const milestones = [
    {
      year: 'Phase I',
      title: 'Corporate Foundation & Legal Establishment',
      status: 'Established',
      description: 'Incorporation of PT Agrinusa Industri Indonesia. Formulation of agro-industrial processing roadmap focused on downstream Indonesian coconut value addition.'
    },
    {
      year: 'Phase II',
      title: 'Supply Chain Architecture & Procurement Networks',
      status: 'Current Operational Focus',
      description: 'Structuring direct origin-level farmer cooperative agreements across primary Indonesian coconut heartlands in Sulawesi and Sumatra to secure consistent raw material intake.'
    },
    {
      year: 'Phase III',
      title: 'Sanitary Manufacturing & Processing Infrastructure',
      status: 'Strategic Execution',
      description: 'Deployment of automated stainless steel de-husking, centrifugal separation, and aseptic packaging lines to meet international food-grade standards.'
    },
    {
      year: 'Phase IV',
      title: 'Global B2B Market Expansion & Export Scale',
      status: 'Target Horizon',
      description: 'Expanding direct commercial supply agreements with industrial food and beverage conglomerates across Asia-Pacific, Europe, Middle East, and North America.'
    }
  ];

  return (
    <div className="w-full">
      <PageHero
        badge="Corporate Profile"
        title="About AGRINUSA INDUSTRIES"
        description="PT Agrinusa Industri Indonesia is an agro-industrial enterprise focused on developing advanced manufacturing capabilities to transform Indonesian agricultural commodities into global food ingredients."
        image="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=1600&q=80"
        currentPage="About Us"
        onNavigateHome={() => onNavigate('home')}
      />

      {/* 1. Company Overview */}
      <section className="py-20 lg:py-28 bg-white border-b border-charcoal-border/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            <div className="lg:col-span-6 space-y-6">
              <SectionHeader
                badge="Institutional Profile"
                title="Company Overview"
                subtitle="PT Agrinusa Industri Indonesia"
              />

              <div className="space-y-4 text-base text-charcoal leading-relaxed font-normal">
                <p>
                  <strong>AGRINUSA INDUSTRIES (PT Agrinusa Industri Indonesia)</strong> is an Indonesian agro-industrial manufacturing company focused on transforming agricultural resources into high-value industrial products for domestic distribution and international export.
                </p>
                <p>
                  Indonesia commands the world's most extensive coconut cultivation base, yet historic trade patterns have frequently seen raw agricultural commodities exported without significant domestic value addition. AGRINUSA was established to alter this paradigm through dedicated industrial processing.
                </p>
                <p>
                  The company specializes in food ingredients, agricultural processing, and value-added manufacturing, with an initial focus on coconut-based industrial ingredients—including aseptic coconut milk, high-fat coconut cream, desiccated coconut, and virgin coconut oil.
                </p>
              </div>

              <div className="pt-4 border-t border-charcoal-border">
                <div className="grid grid-cols-2 gap-4 text-xs">
                  <div className="p-3.5 bg-ivory border border-charcoal-border">
                    <span className="text-gold-dark font-semibold uppercase block text-[10px]">Legal Entity</span>
                    <span className="text-charcoal font-medium text-sm">PT Agrinusa Industri Indonesia</span>
                  </div>
                  <div className="p-3.5 bg-ivory border border-charcoal-border">
                    <span className="text-gold-dark font-semibold uppercase block text-[10px]">Sector</span>
                    <span className="text-charcoal font-medium text-sm">Agro-Industrial Manufacturing</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative border border-charcoal-border shadow-corporate bg-forest-950 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1595974482597-4b8da8879bc5?auto=format&fit=crop&w=1200&q=80"
                  alt="Industrial agricultural processing facility"
                  className="w-full h-[480px] object-cover filter brightness-[0.9]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-950/80 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 p-4 bg-forest-950/85 backdrop-blur-sm border-l-2 border-gold text-xs text-ivory">
                  <span className="font-semibold text-gold block mb-1">Corporate Mission</span>
                  Built to serve institutional food processors with consistent, high-volume B2B ingredient contracts.
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. Vision & Mission */}
      <section className="py-20 lg:py-28 bg-ivory border-b border-charcoal-border/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Strategic Direction"
            title="Vision & Mission"
            subtitle="Guiding principles establishing our institutional identity and daily operational commitments."
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-12">
            
            {/* Vision Card */}
            <div className="lg:col-span-5 bg-forest-950 text-white p-8 sm:p-12 border-t-4 border-gold shadow-corporate flex flex-col justify-between">
              <div className="space-y-6">
                <div className="inline-flex items-center gap-2 text-gold text-xs font-semibold uppercase tracking-[0.2em]">
                  <Target className="w-4 h-4" />
                  <span>Corporate Vision</span>
                </div>
                <h3 className="font-serif text-2xl sm:text-3xl text-white font-normal leading-relaxed">
                  "To become a leading Indonesian agro-industrial enterprise recognized for manufacturing excellence, responsible growth, and global competitiveness."
                </h3>
              </div>
              <div className="pt-8 border-t border-forest-900 text-xs text-ivory/70">
                Strategic benchmark aligned with premier international agribusiness institutions.
              </div>
            </div>

            {/* Mission Card */}
            <div className="lg:col-span-7 bg-white p-8 sm:p-12 border border-charcoal-border shadow-sm flex flex-col justify-between">
              <div className="space-y-6">
                <div className="inline-flex items-center gap-2 text-gold-dark text-xs font-semibold uppercase tracking-[0.2em]">
                  <Compass className="w-4 h-4" />
                  <span>Corporate Mission</span>
                </div>

                <div className="space-y-4">
                  {[
                    "Develop value-added agricultural processing industries.",
                    "Deliver consistent and high-quality industrial ingredients.",
                    "Build long-term relationships with farmers, suppliers, and international customers.",
                    "Improve manufacturing efficiency and responsible resource utilization.",
                    "Contribute to Indonesia's industrial and economic development."
                  ].map((item, index) => (
                    <div key={index} className="flex items-start gap-4">
                      <div className="w-7 h-7 rounded-none bg-ivory border border-charcoal-border text-forest font-mono text-xs font-bold flex items-center justify-center shrink-0">
                        0{index + 1}
                      </div>
                      <p className="text-sm sm:text-base text-charcoal font-medium pt-0.5 leading-snug">
                        {item}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-8 border-t border-charcoal-border/70 text-xs text-charcoal-muted mt-6">
                Execution anchored in ISO/HACCP food safety frameworks and responsible supply chain diligence.
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. Our Philosophy & Corporate Values */}
      <section className="py-20 lg:py-28 bg-white border-b border-charcoal-border/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Institutional Core"
            title="Our Philosophy & Values"
            subtitle="The operational ethics that govern our raw material sourcing, engineering investments, and global commercial partnerships."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
            {corporateValues.map((val, idx) => (
              <div 
                key={idx}
                className="p-8 bg-ivory border border-charcoal-border hover:border-gold transition-colors duration-200"
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className="w-2.5 h-2.5 bg-gold inline-block" />
                  <h3 className="font-serif text-xl sm:text-2xl text-forest-950 font-medium">
                    {val.title}
                  </h3>
                </div>
                <p className="text-sm text-charcoal-muted leading-relaxed">
                  {val.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Leadership & Governance */}
      <section className="py-20 lg:py-28 bg-ivory border-b border-charcoal-border/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Institutional Governance"
            title="Corporate Leadership"
            subtitle="Executive stewardship guided by professional corporate governance and agro-industrial domain expertise."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            {[
              {
                title: 'Board of Directors & Executive Management',
                role: 'Strategic Direction & Industrial Execution',
                note: '[Executive Leadership Placeholder until formal verification]',
                desc: 'Committed to disciplined capital allocation, production operational excellence, and international commercial alignment.'
              },
              {
                title: 'Manufacturing & Operations Desk',
                role: 'Plant Engineering & Technical Quality',
                note: '[Technical Leadership Placeholder until formal verification]',
                desc: 'Overseeing processing mechanics, sanitary closed-loop systems, and continuous quality control protocols.'
              },
              {
                title: 'Sourcing & Sustainable Agriculture Desk',
                role: 'Origin Partnerships & Supply Chain Integrity',
                note: '[Procurement Leadership Placeholder until formal verification]',
                desc: 'Managing direct smallholder community relations, farm-gate pricing transparency, and zero-deforestation compliance.'
              }
            ].map((leader, i) => (
              <div key={i} className="bg-white border border-charcoal-border p-8 flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="w-12 h-12 bg-ivory border border-charcoal-border flex items-center justify-center text-forest">
                    <Users className="w-6 h-6 text-agri" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase tracking-widest text-gold-dark font-semibold block mb-1">
                      {leader.role}
                    </span>
                    <h4 className="font-serif text-xl text-forest-950">
                      {leader.title}
                    </h4>
                  </div>
                  <div className="text-xs font-mono text-charcoal-light bg-ivory p-2 border border-charcoal-border/50">
                    {leader.note}
                  </div>
                  <p className="text-xs sm:text-sm text-charcoal-muted leading-relaxed">
                    {leader.desc}
                  </p>
                </div>

                <div className="pt-6 border-t border-charcoal-border/60 mt-6 text-[11px] text-charcoal-light uppercase tracking-wider">
                  PT Agrinusa Industri Indonesia
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Company Milestones */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Strategic Roadmap"
            title="Company Milestones"
            subtitle="Phased development trajectory establishing sustainable agro-industrial capability."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
            {milestones.map((ms, idx) => (
              <div 
                key={idx}
                className="bg-ivory border-t-2 border-gold border-x border-b border-charcoal-border p-6 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-sm font-bold text-forest">
                      {ms.year}
                    </span>
                    <span className="text-[10px] uppercase tracking-wider text-agri font-semibold bg-white px-2 py-0.5 border border-charcoal-border">
                      {ms.status}
                    </span>
                  </div>
                  <h4 className="font-serif text-lg text-forest-950 font-medium">
                    {ms.title}
                  </h4>
                  <p className="text-xs text-charcoal-muted leading-relaxed">
                    {ms.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-charcoal-border/60 mt-4 text-[10px] text-charcoal-light uppercase tracking-widest font-mono">
                  [Verified Milestones Placeholder]
                </div>
              </div>
            ))}
          </div>

          {/* CTA Banner */}
          <div className="mt-16 bg-forest-950 text-white p-8 sm:p-12 border-l-4 border-gold flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div>
              <h3 className="font-serif text-2xl text-white">
                Interested in Commercial or Institutional Collaboration?
              </h3>
              <p className="text-xs sm:text-sm text-ivory/80 mt-1">
                Our corporate and commercial desks welcome inquiries from industrial ingredient buyers and strategic partners.
              </p>
            </div>
            <button
              onClick={onOpenInquire}
              className="px-6 py-3 bg-gold hover:bg-gold-light text-forest-950 text-xs uppercase tracking-widest font-semibold transition-colors shrink-0"
            >
              Initiate Corporate Inquiry
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
