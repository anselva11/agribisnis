import React, { useState } from 'react';
import { PageId } from '../types';
import { PageHero } from '../components/common/PageHero';
import { SectionHeader } from '../components/common/SectionHeader';
import commiserImg from '../assets/Commiser.png';
import ceoImg from '../assets/ceo.png';
import financeImg from '../assets/Finance.png';
import managerOperasionalImg from '../assets/manager-operasional.png';
import { 
  ShieldCheck, 
  Users, 
  ArrowDown, 
  Briefcase, 
  TrendingUp, 
  Cog, 
  Truck, 
  Microscope, 
  Globe2, 
  FileCheck, 
  Scale, 
  CheckCircle2, 
  Building2,
  ChevronRight,
  GitBranch
} from 'lucide-react';

interface OrganizationPageProps {
  onNavigate: (page: PageId) => void;
  onOpenInquire: () => void;
}

export const OrganizationPage: React.FC<OrganizationPageProps> = ({ onNavigate, onOpenInquire }) => {
  const [activeTab, setActiveTab] = useState<'all' | 'board' | 'executive' | 'departments'>('all');

  // Core Executive Leaders with Provided Official Portraits
  const keyExecutives = [
    {
      id: 'commissioner',
      role: 'BOARD OF COMMISSIONERS',
      localTitle: 'Dewan Komisaris',
      division: 'Supervisory & Fiduciary Oversight',
      image: commiserImg,
      badge: 'Supervisory Board',
      badgeColor: 'bg-[#17324D] text-white',
      cardColor: 'border-[#17324D] bg-gradient-to-br from-[#17324D]/5 to-transparent',
      accentColor: '#17324D',
      responsibilities: [
        'Strategic supervisory governance & institutional oversight',
        'Fiduciary audit compliance and risk management stewardship',
        'Long-term shareholder value and ethical business conduct'
      ]
    },
    {
      id: 'ceo',
      role: 'PRESIDENT DIRECTOR / CEO',
      localTitle: 'Direktur Utama',
      division: 'Executive Directorate & Corporate Strategy',
      image: ceoImg,
      badge: 'Executive Leadership',
      badgeColor: 'bg-[#214B6B] text-white',
      cardColor: 'border-[#214B6B] bg-gradient-to-br from-[#214B6B]/5 to-transparent',
      accentColor: '#214B6B',
      responsibilities: [
        'Overall corporate leadership, executive policy & industrial vision',
        'International agro-processing business development and joint ventures',
        'Cross-functional alignment across operations, finance, and global trade'
      ]
    },
    {
      id: 'finance',
      role: 'FINANCE & CORPORATE AFFAIRS',
      localTitle: 'Direktur / Kepala Keuangan & Korporasi',
      division: 'Financial Governance & Administration',
      image: financeImg,
      badge: 'Corporate Division',
      badgeColor: 'bg-[#EAF1F7] text-[#17324D] border border-[#7895AE]',
      cardColor: 'border-[#7895AE] bg-[#EAF1F7]/30',
      accentColor: '#17324D',
      responsibilities: [
        'Fiscal management, capital structuring & treasury allocation',
        'Corporate accounting, statutory taxation & audit controls',
        'Legal compliance, contracts & regulatory corporate administration'
      ]
    },
    {
      id: 'operations',
      role: 'OPERATIONS & MANUFACTURING',
      localTitle: 'Manager Operasional & Manufaktur',
      division: 'Industrial Operations & Facility Management',
      image: managerOperasionalImg,
      badge: 'Operational Division',
      badgeColor: 'bg-[#EAF1F7] text-[#17324D] border border-[#7895AE]',
      cardColor: 'border-[#7895AE] bg-[#EAF1F7]/30',
      accentColor: '#17324D',
      responsibilities: [
        'Factory floor production cycles & high-throughput processing',
        'Sanitary stainless steel machinery upkeep & preventive maintenance',
        'HSE (Health, Safety, Environment) protocols & industrial quality'
      ]
    }
  ];

  // Six Core Departments according to the flowchart
  const departments = [
    {
      id: 'C',
      code: 'DIV-01',
      title: 'Finance & Corporate Affairs',
      icon: Scale,
      hasPhoto: true,
      executiveImg: financeImg,
      executiveRole: 'Corporate Directorate',
      teamCode: 'C1',
      subUnits: [
        { name: 'Finance & Treasury', desc: 'Working capital & budget management' },
        { name: 'Accounting & Tax', desc: 'Financial reporting & tax compliance' },
        { name: 'Legal & Administration', desc: 'Corporate permits & legal contracts' }
      ]
    },
    {
      id: 'D',
      code: 'DIV-02',
      title: 'Commercial & Business Development',
      icon: TrendingUp,
      hasPhoto: false,
      executiveRole: 'Commercial Division',
      teamCode: 'D1',
      subUnits: [
        { name: 'Sales & Client Accounts', desc: 'B2B food manufacturing partnerships' },
        { name: 'Market Intelligence', desc: 'Pricing models & demand forecasting' },
        { name: 'Business Development', desc: 'New market entry & trade alliances' }
      ]
    },
    {
      id: 'E',
      code: 'DIV-03',
      title: 'Operations & Manufacturing',
      icon: Cog,
      hasPhoto: true,
      executiveImg: managerOperasionalImg,
      executiveRole: 'Plant Operations Manager',
      teamCode: 'E1',
      subUnits: [
        { name: 'Production Circuits', desc: 'Sanitary processing & UHT aseptic lines' },
        { name: 'Facility Maintenance', desc: 'Preventive engineering & CIP systems' },
        { name: 'HSE & Factory Management', desc: 'Occupational safety & industrial hygiene' }
      ]
    },
    {
      id: 'F',
      code: 'DIV-04',
      title: 'Supply Chain & Procurement',
      icon: Truck,
      hasPhoto: false,
      executiveRole: 'Supply Chain Division',
      teamCode: 'F1',
      subUnits: [
        { name: 'Origin Procurement', desc: 'Direct raw coconut intake from growers' },
        { name: 'Warehouse & Staging', desc: 'Controlled ambient & temperature storage' },
        { name: 'Logistics & Distribution', desc: 'Domestic routing & port transshipment' }
      ]
    },
    {
      id: 'G',
      code: 'DIV-05',
      title: 'Quality Assurance & R&D',
      icon: Microscope,
      hasPhoto: false,
      executiveRole: 'Quality & R&D Division',
      teamCode: 'G1',
      subUnits: [
        { name: 'Quality Control (QC)', desc: 'Batch inspection & inline testing' },
        { name: 'Analytical Laboratory', desc: 'Microbiological & chemical verification' },
        { name: 'Product Development', desc: 'Tailored fat, brix & moisture formulations' }
      ]
    },
    {
      id: 'H',
      code: 'DIV-06',
      title: 'Export & Import',
      icon: Globe2,
      hasPhoto: false,
      executiveRole: 'International Trade Division',
      teamCode: 'H1',
      subUnits: [
        { name: 'Export Documentation', desc: 'Phytosanitary, COO & bill of lading' },
        { name: 'Customs Clearance', desc: 'Tariff compliance & export regulation' },
        { name: 'Ocean Freight & Shipping', desc: 'FCL dry/reefer container coordination' }
      ]
    }
  ];

  return (
    <div className="w-full">
      {/* 1. Page Hero Banner */}
      <PageHero
        badge="Governance & Leadership"
        title="Corporate Organizational Structure"
        description="PT Agrinusa Industri Indonesia maintains an institutional corporate governance hierarchy designed to ensure strict operational accountability, certified food-grade manufacturing, and seamless international agro-industrial supply execution."
        image="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=80"
        currentPage="Organization"
        onNavigateHome={() => onNavigate('home')}
      />

      {/* 2. Executive Leadership Spotlight with High-Resolution Official Photos */}
      <section className="py-20 lg:py-28 bg-white border-b border-charcoal-border/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
            <SectionHeader
              badge="Key Corporate Officers"
              title="Executive Leadership"
              subtitle="The driving leadership behind PT Agrinusa Industri Indonesia's industrial vision and corporate governance."
            />
            <div className="flex items-center gap-2 self-start md:self-end">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-forest-50 text-forest text-xs font-semibold tracking-wider uppercase border border-forest/20">
                <ShieldCheck className="w-4 h-4 text-forest" />
                Two-Tier Corporate Board
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {keyExecutives.map((exec) => (
              <div 
                key={exec.id}
                className="bg-ivory/50 border border-charcoal-border hover:border-gold/60 transition-all duration-300 shadow-sm hover:shadow-corporate flex flex-col group"
              >
                {/* Executive Official Portrait */}
                <div className="relative aspect-square w-full overflow-hidden bg-forest-950">
                  <img
                    src={exec.image}
                    alt={exec.role}
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-950/80 via-transparent to-transparent" />
                  
                  {/* Floating Role Badge */}
                  <div className="absolute bottom-3 left-3 right-3">
                    <span className={`inline-block px-2.5 py-1 text-[10px] uppercase font-bold tracking-widest ${exec.badgeColor} shadow-sm`}>
                      {exec.badge}
                    </span>
                  </div>
                </div>

                {/* Profile Information */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <h3 className="font-serif text-lg font-bold text-forest-950 leading-snug">
                      {exec.role}
                    </h3>
                    <p className="text-xs font-semibold text-gold-dark uppercase tracking-wider mt-1">
                      {exec.localTitle}
                    </p>
                    <p className="text-xs text-charcoal-muted mt-2 font-medium">
                      {exec.division}
                    </p>
                  </div>

                  {/* Operational Duties */}
                  <div className="border-t border-charcoal-border/70 pt-4">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-charcoal mb-2.5 flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-forest" />
                      Key Stewardship
                    </div>
                    <ul className="space-y-1.5 text-xs text-charcoal-muted font-normal">
                      {exec.responsibilities.map((resp, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-gold shrink-0 mt-1.5" />
                          <span>{resp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Formal Corporate Hierarchy Diagram (Faithful to Mermaid Flowchart TB) */}
      <section className="py-20 lg:py-28 bg-[#F6F5EF] border-b border-charcoal-border/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-white text-forest text-xs font-bold uppercase tracking-[0.2em] border border-charcoal-border shadow-sm">
              <GitBranch className="w-3.5 h-3.5 text-gold" />
              Organizational Hierarchy Flowchart
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl text-forest-950 font-normal">
              Institutional Governance Architecture
            </h2>
            <p className="text-sm sm:text-base text-charcoal leading-relaxed">
              Standardized reporting structure illustrating the fiduciary relationship between the Board of Commissioners, Executive Director, and the six specialized operational divisions.
            </p>
          </div>

          {/* Diagram Container */}
          <div className="bg-white p-6 sm:p-10 lg:p-12 border border-charcoal-border shadow-corporate rounded-sm relative overflow-hidden">
            
            {/* Visual Hierarchy Diagram Canvas */}
            <div className="flex flex-col items-center w-full">
              
              {/* NODE A: BOARD OF COMMISSIONERS */}
              <div className="w-full max-w-md">
                <div className="bg-[#17324D] text-white p-5 border-2 border-[#17324D] shadow-md flex items-center gap-4 transition-transform hover:-translate-y-0.5">
                  <div className="w-16 h-16 shrink-0 rounded-sm overflow-hidden border border-white/20 bg-forest-950">
                    <img 
                      src={commiserImg} 
                      alt="Dewan Komisaris" 
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div className="flex-1">
                    <div className="text-[10px] uppercase font-bold tracking-widest text-gold-light">
                      Fiduciary Governance Level
                    </div>
                    <h3 className="font-serif text-base sm:text-lg font-bold tracking-wide">
                      BOARD OF COMMISSIONERS
                    </h3>
                    <div className="text-xs text-white/80 font-medium">
                      Dewan Komisaris
                    </div>
                  </div>
                </div>
              </div>

              {/* CONNECTOR: A --> B */}
              <div className="flex flex-col items-center my-3">
                <div className="w-0.5 h-8 bg-[#17324D]" />
                <ArrowDown className="w-5 h-5 text-[#17324D] -mt-1" />
              </div>

              {/* NODE B: PRESIDENT DIRECTOR / CEO */}
              <div className="w-full max-w-md">
                <div className="bg-[#214B6B] text-white p-5 border-2 border-[#214B6B] shadow-md flex items-center gap-4 transition-transform hover:-translate-y-0.5">
                  <div className="w-16 h-16 shrink-0 rounded-sm overflow-hidden border border-white/20 bg-forest-950">
                    <img 
                      src={ceoImg} 
                      alt="Direktur Utama" 
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div className="flex-1">
                    <div className="text-[10px] uppercase font-bold tracking-widest text-gold-light">
                      Executive Command Level
                    </div>
                    <h3 className="font-serif text-base sm:text-lg font-bold tracking-wide">
                      PRESIDENT DIRECTOR / CEO
                    </h3>
                    <div className="text-xs text-white/80 font-medium">
                      Direktur Utama
                    </div>
                  </div>
                </div>
              </div>

              {/* CONNECTOR TRUNK & BRANCHING BAR: B --> C, D, E, F, G, H */}
              <div className="w-full flex flex-col items-center mt-3 mb-8">
                {/* Vertical stem from CEO */}
                <div className="w-0.5 h-8 bg-[#7895AE]" />
                {/* Horizontal distribution bar spanning all 6 divisions on desktop */}
                <div className="hidden xl:block w-[92%] h-0.5 bg-[#7895AE] relative">
                  {/* Drop markers for each of the 6 columns */}
                  <div className="absolute left-[8.33%] -top-1 w-2 h-2 rounded-full bg-[#214B6B] -translate-x-1" />
                  <div className="absolute left-[25%] -top-1 w-2 h-2 rounded-full bg-[#214B6B] -translate-x-1" />
                  <div className="absolute left-[41.66%] -top-1 w-2 h-2 rounded-full bg-[#214B6B] -translate-x-1" />
                  <div className="absolute left-[58.33%] -top-1 w-2 h-2 rounded-full bg-[#214B6B] -translate-x-1" />
                  <div className="absolute left-[75%] -top-1 w-2 h-2 rounded-full bg-[#214B6B] -translate-x-1" />
                  <div className="absolute left-[91.66%] -top-1 w-2 h-2 rounded-full bg-[#214B6B] -translate-x-1" />
                </div>
              </div>

              {/* 6 FUNCTIONAL DIVISIONS (C, D, E, F, G, H) & TEAMS (C1, D1, E1, F1, G1, H1) */}
              <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6">
                {departments.map((dept) => {
                  const Icon = dept.icon;
                  return (
                    <div key={dept.id} className="flex flex-col items-center">
                      
                      {/* LEVEL 3: DEPARTMENT HEADER (classDef dept fill:#EAF1F7,color:#17324D,stroke:#7895AE) */}
                      <div className="w-full bg-[#EAF1F7] text-[#17324D] border-2 border-[#7895AE] p-4 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between min-h-[160px] relative">
                        <div>
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-[10px] font-mono font-bold tracking-wider text-[#17324D]/70 bg-white/70 px-1.5 py-0.5 rounded">
                              NODE {dept.id}
                            </span>
                            <Icon className="w-4 h-4 text-[#17324D]" />
                          </div>

                          <h4 className="font-serif font-bold text-sm leading-snug text-[#17324D]">
                            {dept.title}
                          </h4>
                        </div>

                        {/* If department has official leadership photo (Finance or Operations) */}
                        {dept.hasPhoto && dept.executiveImg ? (
                          <div className="mt-3 pt-2.5 border-t border-[#7895AE]/30 flex items-center gap-2">
                            <img 
                              src={dept.executiveImg} 
                              alt={dept.title}
                              className="w-8 h-8 rounded-full object-cover border border-[#7895AE]" 
                            />
                            <div className="text-[10px] font-semibold text-[#17324D] leading-tight">
                              Officer Assigned
                            </div>
                          </div>
                        ) : (
                          <div className="mt-3 pt-2.5 border-t border-[#7895AE]/30 text-[10px] font-semibold text-[#17324D]/70">
                            {dept.executiveRole}
                          </div>
                        )}
                      </div>

                      {/* CONNECTOR DOWNWARD */}
                      <div className="flex flex-col items-center my-2">
                        <div className="w-0.5 h-4 bg-[#7895AE]" />
                        <ArrowDown className="w-3.5 h-3.5 text-[#7895AE] -mt-1" />
                      </div>

                      {/* LEVEL 4: SUB-DEPARTMENT / TEAM (classDef team fill:#fff,color:#344054,stroke:#B8C5D1) */}
                      <div className="w-full bg-white text-[#344054] border border-[#B8C5D1] p-4 shadow-sm flex-1 flex flex-col justify-between hover:border-[#17324D]/40 transition-colors">
                        <div>
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-[10px] font-mono font-bold text-forest">
                              SUB-UNIT {dept.teamCode}
                            </span>
                          </div>
                          
                          <div className="space-y-2 text-xs">
                            {dept.subUnits.map((sub, sIdx) => (
                              <div key={sIdx} className="pb-2 border-b border-gray-100 last:border-none last:pb-0">
                                <div className="font-semibold text-charcoal flex items-center gap-1.5">
                                  <span className="w-1 h-1 rounded-full bg-forest" />
                                  <span>{sub.name}</span>
                                </div>
                                <div className="text-[11px] text-charcoal-muted pl-2.5 mt-0.5">
                                  {sub.desc}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="mt-4 pt-2 border-t border-gray-100 text-[10px] font-mono text-gray-500 text-center">
                          PT Agrinusa Functional Unit
                        </div>
                      </div>

                    </div>
                  );
                })}
              </div>

            </div>

            {/* Diagram Legend & Specifications */}
            <div className="mt-12 pt-6 border-t border-charcoal-border/70 flex flex-wrap items-center justify-between gap-4 text-xs text-charcoal-muted">
              <div className="flex items-center gap-4 flex-wrap font-medium">
                <span className="font-semibold text-charcoal">Legend Hierarchy:</span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3 h-3 bg-[#17324D] rounded-sm" />
                  <span>Board Level (#17324D)</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3 h-3 bg-[#214B6B] rounded-sm" />
                  <span>President Director / CEO (#214B6B)</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3 h-3 bg-[#EAF1F7] border border-[#7895AE] rounded-sm" />
                  <span>Divisions (#EAF1F7)</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3 h-3 bg-white border border-[#B8C5D1] rounded-sm" />
                  <span>Functional Teams (#B8C5D1)</span>
                </span>
              </div>
              <div className="font-mono text-[11px]">
                Hierarchy Ref: DOC-ORG-AGR-2026-V1
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 4. Governance & Operational Standards */}
      <section className="py-20 lg:py-24 bg-white border-b border-charcoal-border/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Institutional Integrity"
            title="Corporate Governance Principles"
            subtitle="How PT Agrinusa Industri Indonesia upholds operational discipline across every management tier."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            <div className="p-8 bg-ivory/60 border border-charcoal-border hover:border-gold/60 transition-all">
              <div className="w-12 h-12 bg-forest text-gold flex items-center justify-center mb-6">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-xl font-bold text-forest-950 mb-3">
                Two-Tier Corporate Board
              </h3>
              <p className="text-sm text-charcoal leading-relaxed">
                Clear structural separation between supervisory oversight (Dewan Komisaris) and executive daily operations (Direktur Utama), adhering to the Indonesian Company Law (UU No. 40 Tahun 2007).
              </p>
            </div>

            <div className="p-8 bg-ivory/60 border border-charcoal-border hover:border-gold/60 transition-all">
              <div className="w-12 h-12 bg-forest text-gold flex items-center justify-center mb-6">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-xl font-bold text-forest-950 mb-3">
                Food-Grade Audit & SOP Rigor
              </h3>
              <p className="text-sm text-charcoal leading-relaxed">
                Operations & Manufacturing works directly in tandem with Quality Assurance & R&D to ensure sanitary stainless steel circuits, UHT lines, and lab chromatography meet stringent international standards.
              </p>
            </div>

            <div className="p-8 bg-ivory/60 border border-charcoal-border hover:border-gold/60 transition-all">
              <div className="w-12 h-12 bg-forest text-gold flex items-center justify-center mb-6">
                <Globe2 className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-xl font-bold text-forest-950 mb-3">
                Export & Supply Chain Synergy
              </h3>
              <p className="text-sm text-charcoal leading-relaxed">
                Direct alignment between Supply Chain Procurement and Export & Import teams ensures uninterrupted agricultural intake from farmers directly to international shipping corridors.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Corporate Inquiries CTA */}
      <section className="py-16 bg-forest-950 text-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <div className="text-gold uppercase tracking-[0.2em] text-xs font-semibold">
            Institutional Relations & Business Inquiries
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-normal max-w-2xl mx-auto">
            Engage with PT Agrinusa Industri Indonesia's Corporate Directorate
          </h2>
          <p className="text-ivory/70 text-sm max-w-xl mx-auto leading-relaxed">
            For institutional partnerships, commercial B2B supply contracts, or corporate governance inquiries, our executive and commercial management teams are at your service.
          </p>
          <div className="pt-4 flex flex-wrap justify-center gap-4">
            <button
              onClick={onOpenInquire}
              className="px-8 py-3.5 bg-gold hover:bg-gold-light text-forest-950 font-bold text-xs uppercase tracking-widest transition-all shadow-md"
            >
              Contact Corporate Directorate
            </button>
            <button
              onClick={() => onNavigate('business')}
              className="px-8 py-3.5 border border-white/30 hover:border-gold hover:text-gold text-white font-bold text-xs uppercase tracking-widest transition-all"
            >
              Explore Business Divisions
            </button>
          </div>
        </div>
      </section>

    </div>
  );
};

export default OrganizationPage;
