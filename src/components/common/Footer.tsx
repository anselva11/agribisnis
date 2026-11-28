import React from 'react';
import { PageId } from '../../types';
import logoImg from '../../assets/logo3.png';
import { MapPin, Mail, Phone, Linkedin, ArrowUpRight, ShieldCheck, ChevronRight } from 'lucide-react';

interface FooterProps {
  onNavigate: (page: PageId) => void;
  onOpenInquire: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenInquire }) => {
  const currentYear = new Date().getFullYear();

  const handleLink = (page: PageId) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-forest-950 text-ivory relative border-t-2 border-gold/40">
      {/* Upper Corporate Banner within Footer */}
      <div className="border-b border-forest-900 bg-forest-900/60 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <div className="text-gold uppercase tracking-[0.2em] text-xs font-semibold mb-1">
              Industrial Partnerships & Global Supply
            </div>
            <h3 className="font-serif text-2xl sm:text-3xl text-white font-normal">
              Connecting Indonesian Agro-Resources with Global Demand
            </h3>
          </div>
          <button
            onClick={onOpenInquire}
            className="px-6 py-3 bg-gold hover:bg-gold-light text-forest-950 font-semibold text-xs uppercase tracking-widest transition-all inline-flex items-center gap-2 shrink-0 shadow-md"
          >
            <span>Request Commercial Quotation</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-12">
          
          {/* Column 1 & 2: Brand Identity & Legal Entity */}
          <div className="lg:col-span-2 space-y-6">
            {/* Prominent Logo Presentation: Unaltered, Unrecolored, Crisp */}
            <div className="bg-white p-3.5 inline-block shadow-sm border border-gold/30">
              <img
                src={logoImg}
                alt="AGRINUSA INDUSTRIES - PT Agrinusa Industri Indonesia"
                className="h-12 w-auto object-contain"
              />
            </div>

            <div className="space-y-1">
              <div className="font-serif text-xl text-white tracking-wide">
                AGRINUSA INDUSTRIES
              </div>
              <div className="text-sm font-medium text-gold">
                PT Agrinusa Industri Indonesia
              </div>
            </div>

            <p className="text-sm text-ivory/70 leading-relaxed max-w-sm">
              An Indonesian agro-industrial manufacturing company focused on transforming agricultural resources into high-value industrial ingredients for domestic and global B2B markets.
            </p>

            <div className="pt-2">
              <div className="text-xs uppercase tracking-widest text-gold font-semibold mb-1">
                Corporate Tagline
              </div>
              <p className="font-serif italic text-lg text-white">
                “Growing Resources. Creating Global Value.”
              </p>
            </div>
          </div>

          {/* Column 3: Corporate & Business */}
          <div className="space-y-4">
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold border-b border-forest-900 pb-2">
              Corporate
            </h4>
            <ul className="space-y-2.5 text-xs tracking-wider uppercase font-medium">
              <li>
                <button 
                  onClick={() => handleLink('about')} 
                  className="text-ivory/80 hover:text-gold transition-colors flex items-center gap-1.5"
                >
                  <ChevronRight className="w-3 h-3 text-gold/60" />
                  <span>About Us</span>
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleLink('organization')} 
                  className="text-ivory/80 hover:text-gold transition-colors flex items-center gap-1.5"
                >
                  <ChevronRight className="w-3 h-3 text-gold/60" />
                  <span>Organization Structure</span>
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleLink('business')} 
                  className="text-ivory/80 hover:text-gold transition-colors flex items-center gap-1.5"
                >
                  <ChevronRight className="w-3 h-3 text-gold/60" />
                  <span>Our Business</span>
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleLink('manufacturing')} 
                  className="text-ivory/80 hover:text-gold transition-colors flex items-center gap-1.5"
                >
                  <ChevronRight className="w-3 h-3 text-gold/60" />
                  <span>Manufacturing & Facilities</span>
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleLink('sustainability')} 
                  className="text-ivory/80 hover:text-gold transition-colors flex items-center gap-1.5"
                >
                  <ChevronRight className="w-3 h-3 text-gold/60" />
                  <span>Sustainability & ESG</span>
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleLink('news')} 
                  className="text-ivory/80 hover:text-gold transition-colors flex items-center gap-1.5"
                >
                  <ChevronRight className="w-3 h-3 text-gold/60" />
                  <span>News & Updates</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Products & Markets */}
          <div className="space-y-4">
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold border-b border-forest-900 pb-2">
              Industrial Ingredients
            </h4>
            <ul className="space-y-2.5 text-xs tracking-wider uppercase font-medium">
              <li>
                <button 
                  onClick={() => handleLink('products')} 
                  className="text-ivory/80 hover:text-gold transition-colors flex items-center gap-1.5"
                >
                  <ChevronRight className="w-3 h-3 text-gold/60" />
                  <span>Virgin Coconut Oil (VCO)</span>
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleLink('products')} 
                  className="text-ivory/80 hover:text-gold transition-colors flex items-center gap-1.5"
                >
                  <ChevronRight className="w-3 h-3 text-gold/60" />
                  <span>Desiccated Coconut</span>
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleLink('products')} 
                  className="text-ivory/80 hover:text-gold transition-colors flex items-center gap-1.5"
                >
                  <ChevronRight className="w-3 h-3 text-gold/60" />
                  <span>Coconut Palm Sugar</span>
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleLink('products')} 
                  className="text-ivory/80 hover:text-gold transition-colors flex items-center gap-1.5"
                >
                  <ChevronRight className="w-3 h-3 text-gold/60" />
                  <span>Charcoal Briquettes</span>
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleLink('products')} 
                  className="text-ivory/80 hover:text-gold transition-colors flex items-center gap-1.5"
                >
                  <ChevronRight className="w-3 h-3 text-gold/60" />
                  <span>Virgin Coconut Oil</span>
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleLink('markets')} 
                  className="text-ivory/80 hover:text-gold transition-colors flex items-center gap-1.5"
                >
                  <ChevronRight className="w-3 h-3 text-gold/60" />
                  <span>Global Markets</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Column 5: Official Contact Placeholders */}
          <div className="space-y-4">
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold border-b border-forest-900 pb-2">
              Corporate Office
            </h4>
            <div className="space-y-3 text-xs text-ivory/80 leading-relaxed">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-white block">Corporate Headquarters</span>
                  <span className="text-ivory/80">Kabupaten Subang, Jawa Barat, Indonesia</span>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-white block">Business Inquiries</span>
                  <a href="mailto:agrinusaindonesia@gmail.com" className="text-ivory/80 hover:text-gold transition-colors">
                    agrinusaindonesia@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-white block">Corporate Telephone</span>
                  <a href="tel:+6281805886644" className="text-ivory/80 hover:text-gold transition-colors">
                    0818 0588 6644 (+62 818-0588-6644)
                  </a>
                </div>
              </div>

              <div className="pt-2">
                <a
                  href="#linkedin-placeholder"
                  onClick={(e) => e.preventDefault()}
                  className="inline-flex items-center gap-2 text-xs uppercase tracking-wider text-gold hover:text-gold-light transition-colors font-medium border border-gold/30 px-3 py-1.5"
                >
                  <Linkedin className="w-3.5 h-3.5" />
                  <span>[LinkedIn Placeholder]</span>
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Legal Notice & Copyright */}
        <div className="mt-16 pt-8 border-t border-forest-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ivory/60">
          <div>
            © {currentYear} <strong className="text-ivory">PT Agrinusa Industri Indonesia</strong> (AGRINUSA INDUSTRIES). All rights reserved.
          </div>
          <div className="flex items-center gap-6 text-[11px] uppercase tracking-wider">
            <span>B2B Industrial Disclosure</span>
            <span>•</span>
            <span>Institutional Governance</span>
            <span>•</span>
            <button onClick={() => handleLink('contact')} className="hover:text-gold transition-colors">
              Contact Desk
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
