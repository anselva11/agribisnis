import React from 'react';

interface SectionHeaderProps {
  badge?: string;
  title: string;
  subtitle?: string;
  alignment?: 'left' | 'center';
  light?: boolean;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  badge,
  title,
  subtitle,
  alignment = 'left',
  light = false
}) => {
  return (
    <div className={`mb-12 ${alignment === 'center' ? 'text-center mx-auto max-w-3xl' : 'max-w-3xl'}`}>
      {badge && (
        <div className={`inline-flex items-center gap-2 mb-3 text-xs tracking-[0.2em] uppercase font-semibold ${
          light ? 'text-gold' : 'text-gold-dark'
        }`}>
          <span className="w-6 h-[1.5px] bg-gold inline-block"></span>
          <span>{badge}</span>
        </div>
      )}
      <h2 className={`font-serif text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight leading-tight mb-4 ${
        light ? 'text-white' : 'text-forest-950'
      }`}>
        {title}
      </h2>
      {subtitle && (
        <p className={`text-base sm:text-lg leading-relaxed ${
          light ? 'text-white/80' : 'text-charcoal-muted'
        }`}>
          {subtitle}
        </p>
      )}
    </div>
  );
};
