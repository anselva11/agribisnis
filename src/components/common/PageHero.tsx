import React from 'react';
import { PageId } from '../../types';
import { ChevronRight } from 'lucide-react';

interface PageHeroProps {
  badge: string;
  title: string;
  description: string;
  image: string;
  currentPage: string;
  onNavigateHome: () => void;
}

export const PageHero: React.FC<PageHeroProps> = ({
  badge,
  title,
  description,
  image,
  currentPage,
  onNavigateHome
}) => {
  return (
    <section className="relative min-h-[380px] sm:min-h-[440px] flex items-center bg-forest-950 overflow-hidden">
      {/* Background Image with Corporate Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover object-center filter brightness-[0.7] contrast-[1.05]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-forest-950/95 via-forest-900/80 to-forest-950/70" />
        <div className="absolute inset-0 bg-forest-950/30 backdrop-blur-[0.5px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-24 w-full">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs uppercase tracking-widest text-ivory/70 mb-6 font-medium">
          <button 
            onClick={onNavigateHome}
            className="hover:text-gold transition-colors"
          >
            AGRINUSA
          </button>
          <ChevronRight className="w-3.5 h-3.5 text-gold" />
          <span className="text-gold font-semibold">{currentPage}</span>
        </nav>

        {/* Badge & Title */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-8 h-[2px] bg-gold inline-block" />
            <span className="text-gold uppercase tracking-[0.25em] text-xs font-semibold">
              {badge}
            </span>
          </div>
          
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-white font-normal leading-[1.15] mb-5 tracking-tight">
            {title}
          </h1>
          
          <p className="text-base sm:text-lg text-ivory/85 leading-relaxed font-normal">
            {description}
          </p>
        </div>
      </div>

      {/* Subtle Bottom Border Line */}
      <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
    </section>
  );
};
