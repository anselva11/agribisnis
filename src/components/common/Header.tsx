import React, { useState, useEffect } from 'react';
import { PageId } from '../../types';
import logoImg from '../../assets/logo3.png';
import { Menu, X, Globe, Mail, ChevronRight } from 'lucide-react';

interface HeaderProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
  onOpenInquire: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentPage,
  onNavigate,
  onOpenInquire
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems: { id: PageId; label: string }[] = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About Us' },
    { id: 'organization', label: 'Organization' },
    { id: 'business', label: 'Our Business' },
    { id: 'products', label: 'Products' },
    { id: 'manufacturing', label: 'Manufacturing' },
    { id: 'sustainability', label: 'Sustainability' },
    { id: 'markets', label: 'Global Markets' },
    { id: 'news', label: 'News' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleNavClick = (id: PageId) => {
    onNavigate(id);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white shadow-sm transition-all duration-300">
      {/* Sleek Institutional Top Bar */}
      <div className="bg-forest-950 text-ivory/80 text-[11px] font-medium tracking-wider border-b border-forest-900 hidden lg:block">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <span className="text-gold tracking-[0.2em] uppercase font-semibold">
              PT Agrinusa Industri Indonesia
            </span>
            <span className="text-ivory/30">•</span>
            <span className="text-ivory/70">
              Agro-Industrial Manufacturing & B2B Ingredients
            </span>
          </div>

          <div className="flex items-center gap-5 text-xs">
            <button 
              onClick={() => handleNavClick('markets')} 
              className="hover:text-gold transition-colors flex items-center gap-1.5"
            >
              <Globe className="w-3.5 h-3.5 text-gold" />
              <span>International Trade Corridors</span>
            </button>
            <span className="text-ivory/30">|</span>
            <a 
              href="mailto:agrinusaindonesia@gmail.com"
              className="hover:text-gold transition-colors flex items-center gap-1.5"
            >
              <Mail className="w-3.5 h-3.5 text-gold" />
              <span>agrinusaindonesia@gmail.com</span>
            </a>
            <span className="text-ivory/30">|</span>
            <span className="text-gold-light/90 font-mono text-[10px]">EN</span>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className={`transition-all duration-200 border-b border-charcoal-border/60 ${
        isScrolled ? 'py-2.5 sm:py-3 shadow-corporate' : 'py-3.5 sm:py-4'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          
          {/* Official AGRINUSA Logo */}
          <div 
            onClick={() => handleNavClick('home')}
            className="cursor-pointer shrink-0 flex items-center"
            title="AGRINUSA INDUSTRIES - PT Agrinusa Industri Indonesia"
          >
            <img
              src={logoImg}
              alt="AGRINUSA INDUSTRIES"
              className="h-10 sm:h-12 md:h-13 w-auto object-contain transition-transform duration-200 hover:scale-[1.01]"
            />
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-3.5 xl:gap-5 2xl:gap-6 text-[11px] xl:text-[12px] uppercase tracking-[0.08em] font-semibold text-charcoal">
            {navItems.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`relative py-1 transition-colors duration-150 whitespace-nowrap ${
                    isActive 
                      ? 'text-forest font-bold' 
                      : 'text-charcoal hover:text-agri font-medium'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute -bottom-1 left-0 right-0 h-[2px] bg-gold" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Action CTA & Mobile Hamburger */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={onOpenInquire}
              className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 bg-forest text-white text-[11px] font-bold uppercase tracking-widest hover:bg-gold hover:text-forest-950 transition-all duration-200 shadow-sm border border-gold/40 hover:border-gold"
            >
              <span>B2B Inquiries</span>
              <span className="w-1.5 h-1.5 rounded-full bg-gold" />
            </button>

            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-charcoal hover:text-forest focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-charcoal-border shadow-corporate-lg animate-fadeIn">
          <div className="max-w-7xl mx-auto px-4 py-5 space-y-3">
            <div className="text-[11px] uppercase tracking-widest text-gold-dark font-semibold border-b border-charcoal-border/70 pb-2">
              Corporate Navigation
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 pt-1">
              {navItems.map((item) => {
                const isActive = currentPage === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    className={`text-left px-3 py-2.5 text-xs uppercase tracking-wider flex items-center justify-between border-l-2 ${
                      isActive
                        ? 'border-gold bg-ivory text-forest font-bold'
                        : 'border-transparent text-charcoal hover:bg-ivory/60 hover:text-forest font-medium'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && <ChevronRight className="w-3.5 h-3.5 text-gold" />}
                  </button>
                );
              })}
            </div>

            <div className="pt-3 border-t border-charcoal-border flex flex-col gap-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenInquire();
                }}
                className="w-full py-3 bg-forest text-white text-xs uppercase tracking-widest font-semibold text-center hover:bg-forest-800 transition-colors"
              >
                Submit B2B Inquiry / Request Quotation
              </button>
              <div className="text-[10px] text-charcoal-muted text-center">
                PT Agrinusa Industri Indonesia • Official Corporate Portal
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
