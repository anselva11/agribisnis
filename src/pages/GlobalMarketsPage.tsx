import React, { useState } from 'react';
import { PageId, TargetMarket } from '../types';
import { TARGET_MARKETS, INDONESIAN_EXPORT_HUBS } from '../data/markets';
import { PageHero } from '../components/common/PageHero';
import { SectionHeader } from '../components/common/SectionHeader';
import { 
  Globe2, 
  Anchor, 
  Ship, 
  MapPin, 
  ArrowRight, 
  CheckCircle2, 
  ShieldCheck, 
  FileCheck,
  Compass
} from 'lucide-react';

interface GlobalMarketsPageProps {
  onNavigate: (page: PageId) => void;
  onOpenInquire: () => void;
}

export const GlobalMarketsPage: React.FC<GlobalMarketsPageProps> = ({ onNavigate, onOpenInquire }) => {
  const [selectedMarket, setSelectedMarket] = useState<TargetMarket>(TARGET_MARKETS[0]);

  return (
    <div className="w-full">
      <PageHero
        badge="International Supply Corridors"
        title="Global Markets & Strategic Trade Reach"
        description="Connecting Indonesian agro-industrial excellence to major food manufacturing centers across Asia-Pacific, Europe, the Middle East, and North America."
        image="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1600&q=80"
        currentPage="Global Markets"
        onNavigateHome={() => onNavigate('home')}
      />

      {/* Interactive Geographic Map Visualization Section */}
      <section className="py-20 lg:py-28 bg-forest-950 text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Geographic Visual"
            title="Connecting Indonesian Industry to Global Markets"
            subtitle="Strategic commercial positioning to supply industrial food manufacturers across key international import corridors."
            light
          />

          {/* Map Container */}
          <div className="bg-forest-900/70 border border-forest-800 p-6 sm:p-10 shadow-2xl mt-10">
            {/* Disclaimer pill */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-forest-800 text-xs">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-gold animate-ping" />
                <span className="font-mono text-gold uppercase tracking-wider font-semibold">
                  Primary Origin: Republic of Indonesia
                </span>
              </div>
              <div className="bg-forest-950 px-3 py-1 text-ivory/60 border border-forest-800 text-[11px]">
                * Labeled as intended target & expansion markets for commercial supply partnerships.
              </div>
            </div>

            {/* Restrained Stylized SVG World Map Visual */}
            <div className="relative my-8 py-8 px-4 bg-forest-950/80 border border-forest-800/80 rounded-none overflow-hidden">
              <svg 
                viewBox="0 0 1000 500" 
                className="w-full h-auto max-h-[420px] select-none filter drop-shadow-md"
                fill="none" 
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* World Latitude/Longitude Grids */}
                <defs>
                  <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                    <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(182, 154, 100, 0.08)" strokeWidth="0.5" />
                  </pattern>
                </defs>
                <rect width="1000" height="500" fill="url(#grid)" />

                {/* Simplified Continents Outlines */}
                {/* North America */}
                <path
                  d="M150,110 Q210,90 280,120 Q290,180 260,240 Q190,260 140,220 Q120,160 150,110 Z"
                  fill="#173D2B"
                  stroke="#386B45"
                  strokeWidth="1.5"
                  opacity="0.8"
                />
                {/* South America */}
                <path
                  d="M260,260 Q320,280 340,360 Q300,440 270,450 Q240,380 240,320 Z"
                  fill="#173D2B"
                  stroke="#386B45"
                  strokeWidth="1.5"
                  opacity="0.6"
                />
                {/* Europe */}
                <path
                  d="M480,110 Q560,95 580,140 Q550,190 490,190 Q460,150 480,110 Z"
                  fill="#173D2B"
                  stroke="#386B45"
                  strokeWidth="1.5"
                  opacity="0.8"
                />
                {/* Africa */}
                <path
                  d="M480,210 Q560,200 570,280 Q540,380 490,390 Q450,310 480,210 Z"
                  fill="#173D2B"
                  stroke="#386B45"
                  strokeWidth="1.5"
                  opacity="0.6"
                />
                {/* Asia */}
                <path
                  d="M580,110 Q740,90 850,150 Q860,260 760,280 Q660,260 590,200 Z"
                  fill="#173D2B"
                  stroke="#386B45"
                  strokeWidth="1.5"
                  opacity="0.8"
                />
                {/* Australia */}
                <path
                  d="M780,330 Q870,320 880,390 Q820,430 760,400 Z"
                  fill="#173D2B"
                  stroke="#386B45"
                  strokeWidth="1.5"
                  opacity="0.6"
                />

                {/* INDONESIA - Prominently Highlighted Archipelago */}
                <g className="cursor-pointer">
                  {/* Sumatra, Java, Kalimantan, Sulawesi, Papua stylization */}
                  <path
                    d="M690,290 L710,310 L735,325 L755,328 L785,325 L810,320 L830,315"
                    stroke="#B69A64"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                  <circle cx="730" cy="320" r="7" fill="#B69A64" className="animate-pulse" />
                  <circle cx="730" cy="320" r="14" stroke="#B69A64" strokeWidth="1" strokeDasharray="2 2" />
                  <text x="730" y="348" fill="#B69A64" fontSize="12" fontWeight="bold" textAnchor="middle" letterSpacing="1.5">
                    INDONESIA (ORIGIN)
                  </text>
                </g>

                {/* Trade Route Vectors from Indonesia */}
                {/* To Asia Pacific (Yokohama / Shanghai) */}
                <path
                  d="M730,320 Q800,240 810,180"
                  stroke="#B69A64"
                  strokeWidth="2"
                  strokeDasharray="4 4"
                  opacity="0.85"
                />
                <circle cx="810" cy="180" r="5" fill="#B69A64" />
                <text x="822" y="184" fill="#ffffff" fontSize="11" fontWeight="600">
                  Asia Pacific
                </text>

                {/* To Middle East (Jebel Ali / Dubai) */}
                <path
                  d="M730,320 Q660,260 610,240"
                  stroke="#B69A64"
                  strokeWidth="2"
                  strokeDasharray="4 4"
                  opacity="0.85"
                />
                <circle cx="610" cy="240" r="5" fill="#B69A64" />
                <text x="618" y="244" fill="#ffffff" fontSize="11" fontWeight="600">
                  Middle East (MENA)
                </text>

                {/* To Europe (Rotterdam / Hamburg) */}
                <path
                  d="M730,320 Q600,190 520,150"
                  stroke="#B69A64"
                  strokeWidth="2"
                  strokeDasharray="4 4"
                  opacity="0.85"
                />
                <circle cx="520" cy="150" r="5" fill="#B69A64" />
                <text x="440" y="146" fill="#ffffff" fontSize="11" fontWeight="600">
                  Europe (EU)
                </text>

                {/* To North America (Transpacific / Long Beach) */}
                <path
                  d="M730,320 Q890,260 970,220 M120,200 Q180,180 230,170"
                  stroke="#B69A64"
                  strokeWidth="2"
                  strokeDasharray="4 4"
                  opacity="0.85"
                />
                <circle cx="230" cy="170" r="5" fill="#B69A64" />
                <text x="240" y="174" fill="#ffffff" fontSize="11" fontWeight="600">
                  North America
                </text>
              </svg>
            </div>

            {/* Region Selection Pills */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-4">
              {TARGET_MARKETS.map((m) => {
                const isSelected = selectedMarket.code === m.code;
                return (
                  <button
                    key={m.code}
                    onClick={() => setSelectedMarket(m)}
                    className={`p-3.5 text-left transition-all border ${
                      isSelected
                        ? 'bg-gold text-forest-950 border-gold font-semibold shadow-lg'
                        : 'bg-forest-950/60 hover:bg-forest-900 border-forest-800 text-ivory/80'
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="font-mono font-bold">{m.code}</span>
                      <span className={`text-[10px] uppercase tracking-wider ${isSelected ? 'text-forest-950' : 'text-gold'}`}>
                        {m.status}
                      </span>
                    </div>
                    <div className="font-serif text-base">{m.region}</div>
                  </button>
                );
              })}
            </div>

            {/* Selected Market Detail Drawer */}
            <div className="mt-6 p-6 sm:p-8 bg-forest-950 border border-forest-800">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-8 space-y-4">
                  <div className="inline-flex items-center gap-2 text-xs font-semibold text-gold uppercase tracking-widest">
                    <Globe2 className="w-4 h-4" />
                    <span>Target Region Detail: {selectedMarket.region}</span>
                  </div>
                  <h3 className="font-serif text-2xl sm:text-3xl text-white">
                    {selectedMarket.focus}
                  </h3>
                  <p className="text-sm text-ivory/80 leading-relaxed">
                    {selectedMarket.description}
                  </p>

                  <div className="pt-2">
                    <span className="text-xs uppercase tracking-wider text-gold font-semibold block mb-2">
                      Primary Commercial Demand Profiles:
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                      {selectedMarket.primaryDemand.map((d, i) => (
                        <div key={i} className="flex items-center gap-2 bg-forest-900/80 p-2 border border-forest-800 text-ivory">
                          <CheckCircle2 className="w-3.5 h-3.5 text-gold shrink-0" />
                          <span>{d}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-4 bg-forest-900/60 p-5 border border-forest-800 space-y-4 text-xs">
                  <div>
                    <span className="text-gold font-semibold uppercase tracking-wider block mb-1">
                      Strategic Ports of Entry
                    </span>
                    <ul className="space-y-1 text-ivory/80">
                      {selectedMarket.portsOfEntry.map((p, idx) => (
                        <li key={idx} className="flex items-center gap-1.5">
                          <Anchor className="w-3 h-3 text-gold/70 shrink-0" />
                          <span>{p}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-3 border-t border-forest-800">
                    <button
                      onClick={onOpenInquire}
                      className="w-full py-2.5 bg-gold hover:bg-gold-light text-forest-950 text-xs uppercase tracking-wider font-semibold transition-colors text-center block"
                    >
                      Inquire on Regional Delivery
                    </button>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Indonesian Export Infrastructure & Ports */}
      <section className="py-20 lg:py-24 bg-white border-b border-charcoal-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Maritime Infrastructure"
            title="Indonesian Export Departure Hubs"
            subtitle="Strategically located deepwater container terminals ensuring rapid container consolidation, customs clearance, and global ocean departures."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">
            {INDONESIAN_EXPORT_HUBS.map((hub, idx) => (
              <div 
                key={idx}
                className="p-6 bg-ivory border border-charcoal-border space-y-3 shadow-sm hover:border-gold transition-colors"
              >
                <div className="flex items-center justify-between text-forest">
                  <Ship className="w-5 h-5 text-agri" />
                  <span className="font-mono text-xs text-gold-dark font-bold">Node 0{idx + 1}</span>
                </div>
                <h4 className="font-serif text-lg text-forest-950 font-medium">
                  {hub.name}
                </h4>
                <div className="text-xs uppercase tracking-wider text-agri font-semibold">
                  {hub.type}
                </div>
                <p className="text-xs text-charcoal-muted leading-relaxed">
                  {hub.connectivity}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Incoterms & Trade Terms */}
      <section className="py-16 bg-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white p-8 sm:p-10 border border-charcoal-border shadow-sm flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="space-y-3 max-w-2xl">
              <span className="text-xs uppercase tracking-widest text-gold-dark font-semibold block">
                Standard Commercial Execution
              </span>
              <h3 className="font-serif text-2xl text-forest-950">
                International B2B Trade Terms (Incoterms 2020)
              </h3>
              <p className="text-xs sm:text-sm text-charcoal-muted leading-relaxed">
                Agrinusa Industries structures contracts under standardized ICC Incoterms—including FOB (Free on Board) at Indonesian departure ports, CFR (Cost and Freight), and CIF (Cost, Insurance and Freight) to destination ports worldwide.
              </p>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <button
                onClick={onOpenInquire}
                className="px-6 py-3 bg-forest hover:bg-forest-800 text-white text-xs uppercase tracking-widest font-semibold transition-colors"
              >
                Request Freight & Quotation
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
