import React from 'react';
import { PageId } from '../types';
import { PageHero } from '../components/common/PageHero';
import { SectionHeader } from '../components/common/SectionHeader';
import { 
  Leaf, 
  Recycle, 
  Users2, 
  Droplets, 
  Sun, 
  ShieldCheck, 
  Trees, 
  HeartHandshake,
  CheckCircle2
} from 'lucide-react';

interface SustainabilityPageProps {
  onNavigate: (page: PageId) => void;
  onOpenInquire: () => void;
}

export const SustainabilityPage: React.FC<SustainabilityPageProps> = ({ onNavigate, onOpenInquire }) => {
  const sustainabilityPillars = [
    {
      title: 'Responsible Agricultural Sourcing',
      subtitle: 'Ethical Origin & Farm-Gate Transparency',
      desc: 'Over 95% of Indonesian coconut palms are cultivated by independent smallholders. Agrinusa prioritizes direct farm-gate procurement agreements, ensuring transparent price realization for local growers while maintaining strict adherence to zero-deforestation commitments.',
      image: 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=1000&q=80',
      icon: Leaf,
      metrics: ['Direct cooperative relationships', 'Zero-deforestation policy', 'GPS batch provenance mapping']
    },
    {
      title: 'Efficient Resource Utilization & Zero Waste',
      subtitle: 'Complete Whole-Coconut Circularity',
      desc: 'The coconut is an inherently circular crop where virtually zero biomaterial needs to be discarded. Our manufacturing approach structures secondary streams: coconut husk fibers are harvested for industrial coir, and coconut shells are converted into clean-burning industrial biomass and activated carbon precursors.',
      image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=1000&q=80',
      icon: Recycle,
      metrics: ['100% biomass valorization strategy', 'Shell-to-energy recovery circuits', 'Process water recycling & treatment']
    },
    {
      title: 'Agricultural Community Partnerships',
      subtitle: 'Rural Economic Resilience',
      desc: 'Sustainable industrial manufacturing must create lasting value for the agricultural communities that supply it. Through structured seasonal off-take contracts and agricultural agronomy guidance, we support long-term productivity and income stability for farming families across Sulawesi, Sumatra, and Java.',
      image: 'https://images.unsplash.com/photo-1595974482597-4b8da8879bc5?auto=format&fit=crop&w=1000&q=80',
      icon: HeartHandshake,
      metrics: ['Guaranteed off-take agreements', 'Agronomic best practices sharing', 'Rural community economic integration']
    },
    {
      title: 'Sustainable Manufacturing Practices',
      subtitle: 'Energy Efficiency & Clean Operations',
      desc: 'Our processing plants are designed to minimize environmental footprints through high-efficiency heat recovery exchangers on UHT lines, closed-loop Clean-in-Place systems to reduce water consumption, and advanced biological wastewater treatment before discharge.',
      image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1000&q=80',
      icon: Droplets,
      metrics: ['Thermal heat-exchange recovery', 'Advanced effluent neutralization', 'Continuous energy auditing']
    }
  ];

  return (
    <div className="w-full">
      <PageHero
        badge="ESG & Stewardship"
        title="Responsible Growth. Lasting Value."
        description="Balancing agro-industrial growth with environmental stewardship, whole-crop circularity, and enduring economic partnerships with Indonesian farming communities."
        image="https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=1600&q=80"
        currentPage="Sustainability"
        onNavigateHome={() => onNavigate('home')}
      />

      {/* Sustainability Framework Section */}
      <section className="py-20 lg:py-28 bg-white border-b border-charcoal-border/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Sustainability Framework"
            title="Our Commitment to Sustainable Agro-Industry"
            subtitle="At AGRINUSA INDUSTRIES, we believe that long-term industrial competitiveness cannot be decoupled from the ecological health of Indonesian soils and the socio-economic welfare of coconut farming communities."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
            {sustainabilityPillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <div 
                  key={idx}
                  className="bg-ivory border border-charcoal-border overflow-hidden flex flex-col justify-between hover:border-gold transition-colors duration-300"
                >
                  <div className="h-60 overflow-hidden relative bg-forest-950">
                    <img
                      src={pillar.image}
                      alt={pillar.title}
                      className="w-full h-full object-cover filter brightness-[0.9]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-forest-950/70 via-transparent to-transparent" />
                    <div className="absolute top-4 left-4 bg-forest-950/85 text-gold text-xs px-3 py-1 font-mono uppercase tracking-wider border border-gold/40">
                      ESG Pillar 0{idx + 1}
                    </div>
                  </div>

                  <div className="p-6 sm:p-8 space-y-4">
                    <div>
                      <div className="flex items-center gap-2 text-agri text-xs font-semibold uppercase tracking-widest mb-1">
                        <Icon className="w-4 h-4" />
                        <span>{pillar.subtitle}</span>
                      </div>
                      <h3 className="font-serif text-2xl text-forest-950">
                        {pillar.title}
                      </h3>
                    </div>

                    <p className="text-xs sm:text-sm text-charcoal-muted leading-relaxed">
                      {pillar.desc}
                    </p>

                    <div className="pt-3 border-t border-charcoal-border/60 space-y-2">
                      {pillar.metrics.map((m, mIdx) => (
                        <div key={mIdx} className="flex items-center gap-2 text-xs text-charcoal">
                          <CheckCircle2 className="w-3.5 h-3.5 text-agri shrink-0" />
                          <span>{m}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Whole Coconut Circularity Diagram */}
      <section className="py-20 lg:py-24 bg-ivory border-b border-charcoal-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Resource Efficiency"
            title="The Anatomy of Whole-Crop Coconut Circularity"
            subtitle="Zero-waste agro-processing principles transforming every element of the harvested coconut into economic and ecological value."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
            {[
              {
                part: 'White Endosperm (Kernel)',
                use: 'High-Value Food Ingredients',
                desc: 'Extracted into aseptic coconut milk, premium coconut cream, desiccated coconut shreds, and cold-pressed virgin coconut oil.'
              },
              {
                part: 'Liquid Endosperm (Water)',
                use: 'Isotonic Beverage Formulations',
                desc: 'Collected through sterile tapping and vacuum-concentrated into nutrient-rich 60° Brix electrolyte bases.'
              },
              {
                part: 'Coconut Husk (Mesocarp)',
                use: 'Industrial Coir & Peat Substrates',
                desc: 'Fibers separated for erosion control textiles, automotive upholstery filling, and peat-replacement horticultural soil.'
              },
              {
                part: 'Hard Shell (Endocarp)',
                use: 'Clean Industrial Bio-Energy',
                desc: 'Combusted cleanly in factory biomass boilers or pyrolyzed into premium high-density activated carbon for industrial filtration.'
              }
            ].map((part, i) => (
              <div key={i} className="bg-white p-6 border-t-2 border-forest border-x border-b border-charcoal-border space-y-3 shadow-sm">
                <span className="font-mono text-xs font-bold text-gold-dark block">
                  Part 0{i + 1}
                </span>
                <h4 className="font-serif text-lg text-forest-950 font-medium">
                  {part.part}
                </h4>
                <div className="text-xs uppercase tracking-wider font-semibold text-agri">
                  {part.use}
                </div>
                <p className="text-xs text-charcoal-muted leading-relaxed">
                  {part.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sourcing Stewardship Banner */}
      <section className="py-16 bg-forest-950 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <span className="text-gold uppercase tracking-[0.2em] text-xs font-semibold">
              Responsible Partnership
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl text-white mt-1">
              Committed to Sustainable Sourcing Due Diligence
            </h3>
          </div>
          <button
            onClick={onOpenInquire}
            className="px-6 py-3 bg-gold hover:bg-gold-light text-forest-950 font-semibold text-xs uppercase tracking-widest transition-colors shrink-0"
          >
            Inquire on Sourcing Protocols
          </button>
        </div>
      </section>
    </div>
  );
};
