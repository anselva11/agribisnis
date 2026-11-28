import React from 'react';
import { PageId, Product } from '../types';
import { PRODUCTS } from '../data/products';
import { BUSINESS_DIVISIONS } from '../data/divisions';
import { TARGET_MARKETS } from '../data/markets';
import { SectionHeader } from '../components/common/SectionHeader';
import heroBgImg from '../assets/Background (2).png';
import background3Img from '../assets/Background3.png';
import stainlessImg from '../assets/Stainless.jpg';
import laboImg from '../assets/Labo.png';
import fillingImg from '../assets/Filling.png';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Layers,
  Factory,
  ShieldCheck,
  Globe2,
  Leaf,
  Package,
  Compass,
  Building
} from 'lucide-react';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
  onOpenInquireWithProduct: (productName: string) => void;
  onSelectProduct: (product: Product) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onOpenInquireWithProduct,
  onSelectProduct
}) => {
  return (
    <div className="w-full">
      {/* ======================================================== */}
      {/* 1. HERO SECTION                                         */}
      {/* ======================================================== */}
      <section className="relative min-h-[85vh] lg:min-h-[92vh] flex items-center bg-ivory overflow-hidden">
        {/* Full-width cinematic industrial background */}
        <div className="absolute inset-0 z-0">
          <img
            src={heroBgImg}
            alt="AGRINUSA INDUSTRIES - Advancing Indonesia's Agro-Industry"
            className="w-full h-full object-cover object-center"
          />
          {/* Gentle left-side contrast wash so dark font is razor-sharp while keeping the factory vibrant */}
          <div className="absolute inset-0 bg-gradient-to-r from-white/90 via-white/60 via-white/20 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32 w-full">
          <div className="max-w-3xl">
            {/* Elegant gold accent & institutional label */}
            <div className="inline-flex items-center gap-3 mb-6">
              <span className="w-10 h-[2.5px] bg-gold inline-block" />
              <span className="text-forest-950 uppercase tracking-[0.25em] text-xs font-bold">
                PT Agrinusa Industri Indonesia
              </span>
            </div>

            {/* Large editorial headline - Deep Forest Green */}
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-[68px] text-forest-950 font-bold leading-[1.08] tracking-tight mb-7">
              ADVANCING INDONESIA'S AGRO-INDUSTRY
            </h1>

            {/* Supporting text */}
            <p className="text-lg sm:text-xl text-charcoal font-medium leading-relaxed mb-10 max-w-2xl">
              Transforming Indonesia's agricultural resources into high-quality industrial ingredients for businesses and markets around the world.
            </p>

            {/* Corporate Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <button
                onClick={() => onNavigate('business')}
                className="px-8 py-4 bg-forest hover:bg-forest-800 text-white text-xs font-bold uppercase tracking-widest transition-all duration-200 shadow-md inline-flex items-center justify-center gap-2 group"
              >
                <span>Discover Our Business</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={() => onNavigate('products')}
                className="px-8 py-4 bg-white/90 hover:bg-forest hover:text-white text-forest-950 text-xs font-bold uppercase tracking-widest transition-all duration-200 border-2 border-forest-950 inline-flex items-center justify-center gap-2 shadow-sm"
              >
                <span>Explore Our Products</span>
                <ArrowUpRight className="w-4 h-4 text-gold-dark" />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Hero Metric Ribbon */}
        <div className="absolute bottom-0 left-0 right-0 bg-forest-950/90 border-t border-forest-900/80 backdrop-blur-md hidden md:block">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 grid grid-cols-4 gap-6 text-ivory/80 text-xs tracking-wider">
            <div className="border-r border-forest-900/80 pr-4">
              <span className="text-gold font-semibold uppercase block text-[10px]">Primary Origin</span>
              <span className="text-white text-sm font-medium">Republic of Indonesia</span>
            </div>
            <div className="border-r border-forest-900/80 pr-4">
              <span className="text-gold font-semibold uppercase block text-[10px]">Core Focus</span>
              <span className="text-white text-sm font-medium">Coconut-Based Food Ingredients</span>
            </div>
            <div className="border-r border-forest-900/80 pr-4">
              <span className="text-gold font-semibold uppercase block text-[10px]">Supply Orientation</span>
              <span className="text-white text-sm font-medium">B2B Manufacturing & Export</span>
            </div>
            <div>
              <span className="text-gold font-semibold uppercase block text-[10px]">Quality Standard</span>
              <span className="text-white text-sm font-medium">Industrial Food Grade Consistency</span>
            </div>
          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* 2. COMPANY INTRODUCTION                                 */}
      {/* ======================================================== */}
      <section className="py-20 lg:py-28 bg-ivory relative border-b border-charcoal-border/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

            {/* Text Column */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 text-gold-dark text-xs font-semibold tracking-[0.25em] uppercase">
                <span className="w-6 h-[1.5px] bg-gold inline-block" />
                <span>Corporate Overview</span>
              </div>

              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-forest-950 leading-tight">
                Rooted in Indonesia. Built for Global Industries.
              </h2>

              <p className="text-base sm:text-lg text-charcoal leading-relaxed font-normal">
                AGRINUSA INDUSTRIES is an Indonesian agro-industrial manufacturing company committed to developing value-added agricultural processing capabilities. Through responsible sourcing, industrial manufacturing, and quality-driven operations, we aim to connect Indonesia's agricultural resources with global industry demand.
              </p>

              <div className="pt-2 border-t border-charcoal-border/70 space-y-3">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-agri shrink-0 mt-0.5" />
                  <p className="text-sm text-charcoal-muted leading-relaxed">
                    <strong className="text-charcoal">Downstream Value Creation:</strong> Prioritizing secondary industrial processing to produce shelf-stable, high-purity food ingredients.
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-agri shrink-0 mt-0.5" />
                  <p className="text-sm text-charcoal-muted leading-relaxed">
                    <strong className="text-charcoal">Origin Integrity:</strong> Structuring direct agricultural relationships across primary Indonesian coconut production regions.
                  </p>
                </div>
              </div>

              <div className="pt-4">
                <button
                  onClick={() => onNavigate('about')}
                  className="px-6 py-3 bg-forest hover:bg-forest-800 text-white text-xs uppercase tracking-widest font-semibold transition-all inline-flex items-center gap-2"
                >
                  <span>Learn About Our Institutional Profile</span>
                  <ArrowRight className="w-3.5 h-3.5 text-gold" />
                </button>
              </div>
            </div>

            {/* Large Editorial Photograph */}
            <div className="lg:col-span-6">
              <div className="relative">
                <div className="relative overflow-hidden shadow-corporate border border-charcoal-border">
                  <img
                    src="https://images.unsplash.com/photo-1595974482597-4b8da8879bc5?auto=format&fit=crop&w=1200&q=80"
                    alt="Agricultural production and manufacturing in Indonesia"
                    className="w-full h-[450px] sm:h-[520px] object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-950/70 via-transparent to-transparent" />

                  {/* Photo Caption Tag */}
                  <div className="absolute bottom-5 left-5 right-5 p-4 bg-forest-950/85 backdrop-blur-sm border-l-2 border-gold text-xs text-ivory/90">
                    <span className="text-gold font-semibold uppercase tracking-wider block mb-0.5">
                      Indonesian Agricultural Foundation
                    </span>
                    Integrating primary farm-gate procurement with standardized industrial processing operations.
                  </div>
                </div>

                <div className="hidden sm:block absolute -top-4 -right-4 w-24 h-24 border-t-2 border-r-2 border-gold -z-0 pointer-events-none" />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* 3. BUSINESS DIVISIONS                                    */}
      {/* ======================================================== */}
      <section className="py-20 lg:py-28 bg-white border-b border-charcoal-border/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Operating Architecture"
            title="Business Divisions"
            subtitle="Organized across three specialized pillars to ensure end-to-end integration from Indonesian agricultural origin to overseas industrial delivery."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {BUSINESS_DIVISIONS.map((division) => (
              <div
                key={division.id}
                className="group bg-ivory border border-charcoal-border hover:border-gold transition-all duration-300 flex flex-col h-full shadow-sm hover:shadow-corporate"
              >
                {/* Large Photography */}
                <div className="relative h-64 overflow-hidden bg-forest-950">
                  <img
                    src={division.image}
                    alt={division.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 filter brightness-[0.88]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-950/60 to-transparent" />
                  <div className="absolute top-4 left-4 bg-forest-950/90 text-gold px-3 py-1 font-mono text-xs uppercase tracking-widest border-l-2 border-gold">
                    Division {division.code}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-5">
                  <div className="space-y-3">
                    <h3 className="font-serif text-2xl text-forest-950 group-hover:text-forest transition-colors">
                      {division.title}
                    </h3>
                    <p className="text-xs uppercase tracking-wider text-agri font-semibold">
                      {division.headline}
                    </p>
                    <p className="text-sm text-charcoal-muted leading-relaxed">
                      {division.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-charcoal-border/60">
                    <button
                      onClick={() => onNavigate('business')}
                      className="text-xs uppercase tracking-widest font-semibold text-forest group-hover:text-gold-dark transition-colors inline-flex items-center gap-1.5"
                    >
                      <span>Discover More</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* 4. OUR PRODUCTS                                         */}
      {/* ======================================================== */}
      <section className="py-20 lg:py-28 bg-ivory border-b border-charcoal-border/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <SectionHeader
              badge="Industrial Ingredients"
              title="Our Products"
              subtitle="Official portfolio of standardized coconut-based derivatives, agricultural sweeteners, and bio-energy briquettes for B2B manufacturers."
            />
            <button
              onClick={() => onNavigate('products')}
              className="px-6 py-3 bg-white border border-charcoal-border hover:border-forest text-xs uppercase tracking-widest font-semibold text-charcoal hover:text-forest transition-colors self-start md:self-end shrink-0 inline-flex items-center gap-2"
            >
              <span>View Full Technical Portfolio</span>
              <ArrowUpRight className="w-4 h-4 text-gold" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {PRODUCTS.slice(0, 6).map((product) => {
              const isLocalPhoto = product.image.startsWith('/products/');
              return (
                <div
                  key={product.id}
                  className="bg-white border border-charcoal-border hover:border-gold transition-all duration-300 flex flex-col justify-between shadow-sm hover:shadow-corporate group"
                >
                  <div>
                    {/* Product Image */}
                    <div className={`relative h-60 overflow-hidden flex items-center justify-center ${isLocalPhoto ? 'bg-white p-3' : 'bg-forest-950'
                      }`}>
                      <img
                        src={product.image}
                        alt={product.name}
                        className={`w-full h-full object-contain group-hover:scale-105 transition-transform duration-500 ${isLocalPhoto ? 'filter contrast-[1.02]' : 'object-cover filter brightness-[0.92]'
                          }`}
                      />
                      <div className="absolute top-3 right-3 bg-forest-950/85 text-gold text-[10px] uppercase tracking-wider px-2.5 py-1 border border-gold/40">
                        {product.category}
                      </div>
                      {product.localName && (
                        <div className="absolute bottom-2 left-2 bg-ivory/90 text-charcoal-muted text-[10px] font-mono px-2 py-0.5 border border-charcoal-border/70 backdrop-blur-sm">
                          {product.localName}
                        </div>
                      )}
                    </div>

                    {/* Product info */}
                    <div className="p-6 space-y-3">
                      <div className="text-[11px] font-semibold uppercase tracking-widest text-agri">
                        {product.tagline}
                      </div>
                      <h3 className="font-serif text-2xl text-forest-950">
                        {product.name}
                      </h3>
                      <p className="text-xs sm:text-sm text-charcoal-muted leading-relaxed line-clamp-3">
                        {product.description}
                      </p>

                      {/* Industrial Application */}
                      <div className="pt-3 border-t border-charcoal-border/50">
                        <span className="text-[10px] uppercase tracking-wider text-charcoal font-semibold block mb-1">
                          Primary Industrial Application:
                        </span>
                        <p className="text-xs text-charcoal font-medium">
                          {product.applications[0]}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Card Actions */}
                  <div className="p-6 pt-0 flex items-center justify-between border-t border-charcoal-border/40 mt-4">
                    <button
                      onClick={() => {
                        onSelectProduct(product);
                        onNavigate('products');
                      }}
                      className="text-xs uppercase tracking-wider font-semibold text-forest hover:text-gold-dark transition-colors inline-flex items-center gap-1"
                    >
                      <span>Learn More</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>

                    <button
                      onClick={() => onOpenInquireWithProduct(product.name)}
                      className="text-[11px] uppercase tracking-wider font-semibold text-gold-dark hover:underline"
                    >
                      Request Spec Sheet
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* 5. MANUFACTURING & FACILITIES                           */}
      {/* ======================================================== */}
      <section className="py-20 lg:py-28 bg-white border-b border-charcoal-border/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

            <div className="lg:col-span-5 space-y-6">
              <SectionHeader
                badge="Operational Rigor"
                title="Manufacturing Excellence"
                subtitle="Our manufacturing approach is built around operational discipline, product consistency, quality assurance, and efficient agricultural processing."
              />

              <div className="space-y-4 text-sm text-charcoal-muted leading-relaxed">
                <p>
                  Industrial processing requires unwavering sanitary control and mechanical discipline. From raw coconut intake to automated separation, each stage is managed to prevent enzymatic degradation and microbiological hazards.
                </p>
                <p>
                  Our processing architecture prioritizes continuous closed-loop stainless steel circuits, calibrated thermal regimes, and disciplined batch serialization.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="p-4 bg-ivory border border-charcoal-border">
                  <Factory className="w-5 h-5 text-agri mb-2" />
                  <h4 className="font-serif text-base text-forest-950 font-medium">Sanitary Processing</h4>
                  <p className="text-xs text-charcoal-muted mt-1">Stainless steel food-grade contact surfaces & CIP protocols.</p>
                </div>
                <div className="p-4 bg-ivory border border-charcoal-border">
                  <ShieldCheck className="w-5 h-5 text-agri mb-2" />
                  <h4 className="font-serif text-base text-forest-950 font-medium">Quality Assurance</h4>
                  <p className="text-xs text-charcoal-muted mt-1">Batch-by-batch laboratory validation before consignment release.</p>
                </div>
              </div>

              <div>
                <button
                  onClick={() => onNavigate('manufacturing')}
                  className="px-6 py-3 bg-forest hover:bg-forest-800 text-white text-xs uppercase tracking-widest font-semibold transition-colors inline-flex items-center gap-2"
                >
                  <span>Explore Facilities & QC Protocols</span>
                  <ArrowRight className="w-3.5 h-3.5 text-gold" />
                </button>
              </div>
            </div>

            {/* Industrial Photography Grid */}
            <div className="lg:col-span-7">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <div className="h-56 overflow-hidden shadow-sm border border-charcoal-border bg-forest-950">
                    <img
                      src={stainlessImg}
                      alt="Stainless steel food processing machinery"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="h-64 overflow-hidden shadow-sm border border-charcoal-border bg-forest-950">
                    <img
                      src={laboImg}
                      alt="Quality control laboratories and analytical testing"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                <div className="space-y-4 pt-6">
                  <div className="h-64 overflow-hidden shadow-sm border border-charcoal-border bg-forest-950">
                    <img
                      src={fillingImg}
                      alt="Aseptic filling lines and enclosed processing"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="h-56 overflow-hidden shadow-sm border border-charcoal-border bg-forest-950">
                    <img
                      src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80"
                      alt="Warehouses, bulk packaging and raw material handling"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* 6. SUSTAINABILITY                                       */}
      {/* ======================================================== */}
      <section className="py-20 lg:py-28 bg-forest-950 text-white relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-25">
          <img
            src="https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=1600&q=80"
            alt="Agricultural plantation and sustainable forestry in Indonesia"
            className="w-full h-full object-cover filter grayscale contrast-125"
          />
          <div className="absolute inset-0 bg-forest-950/85" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Long-Term Stewardship"
            title="Responsible Growth. Lasting Value."
            subtitle="Anchored in sustainable agricultural sourcing, full-coconut utilization, and long-term socio-economic partnerships with Indonesian smallholder farming communities."
            light
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            <div className="p-8 bg-forest-900/60 border border-forest-800/80 backdrop-blur-sm space-y-4">
              <Leaf className="w-8 h-8 text-gold" />
              <h3 className="font-serif text-2xl text-white">
                Responsible Sourcing
              </h3>
              <p className="text-sm text-ivory/80 leading-relaxed">
                Direct procurement partnerships with Indonesian agricultural cooperatives. Strict adherence to zero-deforestation mandates and traceable farm-gate origins.
              </p>
            </div>

            <div className="p-8 bg-forest-900/60 border border-forest-800/80 backdrop-blur-sm space-y-4">
              <Layers className="w-8 h-8 text-gold" />
              <h3 className="font-serif text-2xl text-white">
                Zero-Waste Processing
              </h3>
              <p className="text-sm text-ivory/80 leading-relaxed">
                Every component of the harvested coconut is valorized: kernel for food ingredients, husk for industrial coir fiber, and shell for clean bio-energy biomass.
              </p>
            </div>

            <div className="p-8 bg-forest-900/60 border border-forest-800/80 backdrop-blur-sm space-y-4">
              <Compass className="w-8 h-8 text-gold" />
              <h3 className="font-serif text-2xl text-white">
                Community Partnerships
              </h3>
              <p className="text-sm text-ivory/80 leading-relaxed">
                Empowering independent farming families through fair commercial agreements, structured seasonal off-take, and agricultural productivity training.
              </p>
            </div>
          </div>

          <div className="mt-12 text-center">
            <button
              onClick={() => onNavigate('sustainability')}
              className="px-8 py-3.5 bg-gold hover:bg-gold-light text-forest-950 text-xs font-semibold uppercase tracking-widest transition-colors inline-flex items-center gap-2 shadow-sm"
            >
              <span>Review Our Sustainability Principles</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* 7. GLOBAL MARKETS                                       */}
      {/* ======================================================== */}
      <section className="py-20 lg:py-28 bg-ivory border-b border-charcoal-border/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="International Reach"
            title="Connecting Indonesian Industry to Global Markets"
            subtitle="Strategic commercial positioning to supply industrial food manufacturers across key international import corridors."
          />

          {/* Sophisticated Geographic / Trade Corridors Visual */}
          <div className="bg-white border border-charcoal-border p-6 sm:p-10 shadow-sm mt-8">
            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 border-b border-charcoal-border pb-6 mb-8">
              <div>
                <div className="text-xs uppercase tracking-widest text-gold-dark font-semibold">
                  Geographic Expansion Strategy
                </div>
                <h3 className="font-serif text-2xl text-forest-950 mt-1">
                  Target Industrial Markets & Ocean Corridors
                </h3>
              </div>
              <div className="text-xs text-charcoal-muted bg-ivory px-3.5 py-1.5 border border-charcoal-border">
                * Note: Categorized as intended target and expansion markets for institutional supply.
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {TARGET_MARKETS.map((market) => (
                <div
                  key={market.code}
                  className="p-5 bg-ivory border border-charcoal-border hover:border-gold transition-colors flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-bold text-forest bg-white px-2 py-0.5 border border-charcoal-border">
                        {market.code}
                      </span>
                      <span className="text-[10px] uppercase tracking-wider text-gold-dark font-semibold">
                        {market.status}
                      </span>
                    </div>

                    <h4 className="font-serif text-xl text-forest-950">
                      {market.region}
                    </h4>

                    <p className="text-xs text-charcoal-muted leading-relaxed">
                      {market.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-charcoal-border/60 mt-4 space-y-1 text-xs">
                    <div className="text-[10px] uppercase tracking-wider text-charcoal font-semibold">
                      Key Target Ports:
                    </div>
                    <div className="text-charcoal-muted line-clamp-1">
                      {market.portsOfEntry.join(', ')}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 pt-6 border-t border-charcoal-border flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-xs text-charcoal-muted flex items-center gap-2">
                <Globe2 className="w-4 h-4 text-agri" />
                <span>Export departures coordinated through Tanjung Priok (Jakarta), Belawan (Medan), and Tanjung Perak (Surabaya).</span>
              </div>
              <button
                onClick={() => onNavigate('markets')}
                className="text-xs uppercase tracking-widest font-semibold text-forest hover:text-gold-dark transition-colors inline-flex items-center gap-1.5"
              >
                <span>View Full Market Logistics Overview</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* 8. CORPORATE STATEMENT                                   */}
      {/* ======================================================== */}
      <section className="relative py-24 lg:py-32 bg-forest-950 overflow-hidden text-center text-white">
        {/* Large Photographic Banner Background */}
        <div className="absolute inset-0 z-0">
          <img
            src={background3Img}
            alt="From Indonesia's Agricultural Resources to Global Industrial Value"
            className="w-full h-full object-cover object-center filter brightness-[0.65] contrast-[1.05]"
          />
          <div className="absolute inset-0 bg-forest-950/75" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="inline-flex items-center justify-center gap-3">
            <span className="w-8 h-[2px] bg-gold inline-block" />
            <span className="text-gold uppercase tracking-[0.25em] text-xs font-semibold">
              AGRINUSA INDUSTRIES
            </span>
            <span className="w-8 h-[2px] bg-gold inline-block" />
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal leading-tight tracking-tight text-white max-w-3xl mx-auto">
            "From Indonesia's Agricultural Resources to Global Industrial Value."
          </h2>

          <p className="text-base sm:text-lg text-ivory/90 leading-relaxed font-normal max-w-2xl mx-auto">
            We believe the future of agro-industry lies in responsible processing, manufacturing excellence, and long-term partnerships.
          </p>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => onNavigate('contact')}
              className="px-8 py-3.5 bg-gold hover:bg-gold-light text-forest-950 text-xs font-semibold uppercase tracking-widest transition-all shadow-md inline-flex items-center gap-2"
            >
              <span>Contact Our Commercial Team</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => onNavigate('about')}
              className="px-8 py-3.5 bg-transparent border border-white/40 hover:border-white text-white text-xs font-semibold uppercase tracking-widest transition-colors"
            >
              <span>Explore Corporate Profile</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
