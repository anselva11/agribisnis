import React, { useState } from 'react';
import { PageId, Product } from '../types';
import { PRODUCTS } from '../data/products';
import { PageHero } from '../components/common/PageHero';
import { SectionHeader } from '../components/common/SectionHeader';
import { 
  CheckCircle2, 
  ArrowRight, 
  Download, 
  FlaskConical, 
  Package, 
  ShieldCheck, 
  FileText,
  SlidersHorizontal,
  X,
  Flame,
  Sparkles
} from 'lucide-react';

interface ProductsPageProps {
  onNavigate: (page: PageId) => void;
  onOpenInquireWithProduct: (productName: string, inquiryType?: string) => void;
  selectedProductState?: Product | null;
}

export const ProductsPage: React.FC<ProductsPageProps> = ({
  onNavigate,
  onOpenInquireWithProduct,
  selectedProductState
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeModalProduct, setActiveModalProduct] = useState<Product | null>(selectedProductState || null);
  const [downloadSuccessToast, setDownloadSuccessToast] = useState<string | null>(null);

  const categories = [
    'All', 
    'Industrial Fats & Oils', 
    'Food Ingredients', 
    'Agricultural Commodities', 
    'Agro-Biomass & Energy', 
    'Coconut Derivatives'
  ];

  const filteredProducts = selectedCategory === 'All'
    ? PRODUCTS
    : PRODUCTS.filter(p => p.category === selectedCategory);

  const handleDownloadTDS = (product: Product) => {
    setDownloadSuccessToast(`Technical Datasheet (TDS) for ${product.name} compiled. Commercial desk notified.`);
    setTimeout(() => {
      setDownloadSuccessToast(null);
    }, 4000);
  };

  return (
    <div className="w-full">
      <PageHero
        badge="B2B Agro-Ingredients Portfolio"
        title="Industrial Products & Agro-Ingredients"
        description="Official portfolio of standardized coconut derivatives, refined agricultural commodities, and whole-crop bio-energy briquettes engineered for industrial processors and international distributors."
        image="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=1600&q=80"
        currentPage="Products"
        onNavigateHome={() => onNavigate('home')}
      />

      {/* Category Filter Bar */}
      <section className="bg-white border-b border-charcoal-border sticky top-[72px] sm:top-[80px] z-20 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0 w-full lg:w-auto">
            <span className="text-xs uppercase tracking-wider text-charcoal-muted font-semibold flex items-center gap-1.5 mr-2 shrink-0">
              <SlidersHorizontal className="w-3.5 h-3.5 text-gold-dark" />
              <span>Category:</span>
            </span>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 text-xs uppercase tracking-wider font-semibold transition-colors shrink-0 ${
                  selectedCategory === cat
                    ? 'bg-forest text-white'
                    : 'bg-ivory text-charcoal hover:bg-forest/10 border border-charcoal-border'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-2 text-xs text-charcoal-muted">
            <ShieldCheck className="w-4 h-4 text-agri" />
            <span>Official Factory Inventory • B2B Export Standard</span>
          </div>
        </div>
      </section>

      {/* Download Alert Toast */}
      {downloadSuccessToast && (
        <div className="fixed bottom-6 right-6 z-50 bg-forest-950 text-white p-4 border-l-4 border-gold shadow-2xl flex items-center gap-3 animate-fadeIn max-w-md">
          <FileText className="w-5 h-5 text-gold shrink-0" />
          <div className="text-xs">
            <p className="font-semibold text-gold">Technical Datasheet Generated</p>
            <p className="text-ivory/80">{downloadSuccessToast}</p>
          </div>
          <button onClick={() => setDownloadSuccessToast(null)} className="ml-auto text-ivory hover:text-white">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Products Grid Section */}
      <section className="py-16 lg:py-24 bg-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product) => {
              const isLocalPhoto = product.image.startsWith('/products/');
              return (
                <div
                  key={product.id}
                  className="bg-white border border-charcoal-border hover:border-gold transition-all duration-300 flex flex-col justify-between shadow-sm hover:shadow-corporate group"
                >
                  <div>
                    {/* Product Image Display: High-clarity rendering */}
                    <div className={`relative h-64 overflow-hidden flex items-center justify-center ${
                      isLocalPhoto ? 'bg-white p-3' : 'bg-forest-950'
                    }`}>
                      <img
                        src={product.image}
                        alt={product.name}
                        className={`w-full h-full object-contain group-hover:scale-105 transition-transform duration-500 ${
                          isLocalPhoto ? 'filter contrast-[1.02]' : 'object-cover filter brightness-[0.92]'
                        }`}
                      />
                      <div className="absolute top-3 left-3 bg-forest-950/85 text-gold text-[10px] uppercase tracking-wider px-2.5 py-1 border border-gold/40">
                        {product.category}
                      </div>

                      {product.localName && (
                        <div className="absolute bottom-2 right-2 bg-ivory/90 text-charcoal-muted text-[10px] font-mono px-2 py-0.5 border border-charcoal-border/70 backdrop-blur-sm">
                          {product.localName}
                        </div>
                      )}
                    </div>

                    {/* Body Content */}
                    <div className="p-6 sm:p-7 space-y-4">
                      <div>
                        <span className="text-[11px] font-mono text-agri font-semibold uppercase tracking-wider block mb-1">
                          {product.tagline}
                        </span>
                        <h3 className="font-serif text-2xl text-forest-950">
                          {product.name}
                        </h3>
                      </div>

                      <p className="text-xs sm:text-sm text-charcoal-muted leading-relaxed line-clamp-3">
                        {product.description}
                      </p>

                      {/* Industrial Application */}
                      <div className="pt-3 border-t border-charcoal-border/60">
                        <span className="text-[10px] uppercase tracking-wider text-charcoal font-semibold block mb-1">
                          Primary Industrial Application:
                        </span>
                        <p className="text-xs text-charcoal font-medium">
                          {product.applications[0]}
                        </p>
                      </div>

                      {/* Key Technical Metric Preview */}
                      <div className="bg-ivory p-3 border border-charcoal-border/70 text-xs grid grid-cols-2 gap-2">
                        <div>
                          <span className="text-charcoal-light block text-[10px] uppercase">
                            {product.specs.calorificValue ? 'Calorific Heat:' : product.specs.purityIcumsa ? 'Purity Standard:' : product.specs.proteinGluten ? 'Protein/Gluten:' : 'Fat Content:'}
                          </span>
                          <span className="font-mono text-forest font-semibold truncate block">
                            {product.specs.calorificValue || product.specs.purityIcumsa || product.specs.proteinGluten || product.specs.fatContent || 'Standardized'}
                          </span>
                        </div>
                        <div>
                          <span className="text-charcoal-light block text-[10px] uppercase">Shelf Life:</span>
                          <span className="font-mono text-forest font-semibold truncate block">
                            {product.specs.shelfLife ? product.specs.shelfLife.split('(')[0] : '18-24 Mo'}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Card Action Footer */}
                  <div className="p-6 pt-0 border-t border-charcoal-border/50 flex items-center justify-between mt-4">
                    <button
                      onClick={() => setActiveModalProduct(product)}
                      className="text-xs uppercase tracking-wider font-semibold text-forest hover:text-gold-dark transition-colors inline-flex items-center gap-1.5"
                    >
                      <span>Full Specification</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>

                    <button
                      onClick={() => onOpenInquireWithProduct(product.name, 'Product Lab Sample Request')}
                      className="px-3 py-1.5 bg-ivory hover:bg-forest hover:text-white text-forest text-[11px] uppercase tracking-wider font-semibold border border-charcoal-border transition-colors"
                    >
                      Request Sample
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Industrial Packaging & Logistics Section */}
      <section className="py-20 lg:py-24 bg-white border-t border-charcoal-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Export Configurations"
            title="Industrial Packaging & Palletization Standards"
            subtitle="Engineered for long-distance maritime freight, protecting product sterility, oxidation resistance, and physical purity."
          />

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-10">
            {[
              {
                title: 'Export Multi-ply Kraft (25kg / 50kg)',
                desc: 'Polyethylene inner barrier film inside high-burst multi-wall paper bags. Standard for Desiccated Coconut, Coconut Palm Sugar, and Flour.'
              },
              {
                title: 'Aseptic Steel Drums (190kg / 200L)',
                desc: 'Food-grade internally coated heavy steel drums with tamper-evident bung seals and aseptic foil liners for VCO, Liquid Coconut Cream & Milk.'
              },
              {
                title: 'Flexible Big Bags (500kg - 1,000kg FIBC)',
                desc: 'UV-stabilized woven polypropylene big bags with discharge spouts, corner lifting loops, and internal liners for continuous industrial silo feed.'
              },
              {
                title: 'Master Export Cartons (Briquettes & Retail-Ready)',
                desc: 'Heavy-duty 5-ply corrugated master cartons with moisture barrier shrink-wrap and corner protectors for containerized maritime shipments.'
              }
            ].map((pkg, i) => (
              <div key={i} className="p-6 bg-ivory border border-charcoal-border space-y-3">
                <Package className="w-6 h-6 text-agri" />
                <h4 className="font-serif text-lg text-forest-950">{pkg.title}</h4>
                <p className="text-xs text-charcoal-muted leading-relaxed">{pkg.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Product Detail Modal */}
      {activeModalProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          <div 
            className="fixed inset-0 bg-forest-950/80 backdrop-blur-sm"
            onClick={() => setActiveModalProduct(null)}
          />

          <div className="relative bg-white border border-charcoal-border shadow-2xl max-w-3xl w-full p-6 sm:p-8 z-10 max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setActiveModalProduct(null)}
              className="absolute top-5 right-5 p-2 text-charcoal-light hover:text-forest transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-6">
              <div className="border-b border-charcoal-border pb-4">
                <div className="flex items-center gap-2 text-xs font-semibold text-agri uppercase tracking-widest mb-1">
                  <span>{activeModalProduct.category}</span>
                  {activeModalProduct.localName && <span>• {activeModalProduct.localName}</span>}
                  <span>• Technical Data Sheet</span>
                </div>
                <h2 className="font-serif text-3xl text-forest-950">
                  {activeModalProduct.name}
                </h2>
                <p className="text-sm text-gold-dark font-medium mt-1">
                  {activeModalProduct.tagline}
                </p>
              </div>

              {/* Product Photo in Modal */}
              <div className="h-64 sm:h-72 bg-white border border-charcoal-border p-4 flex items-center justify-center overflow-hidden">
                <img
                  src={activeModalProduct.image}
                  alt={activeModalProduct.name}
                  className="max-h-full max-w-full object-contain"
                />
              </div>

              {/* Product Overview */}
              <div className="text-sm text-charcoal leading-relaxed">
                {activeModalProduct.description}
              </div>

              {/* B2B Highlight Note */}
              <div className="p-3.5 bg-agri/10 border-l-2 border-agri text-xs text-forest">
                <strong className="block text-forest-950 font-semibold mb-0.5">Manufacturing & Commercial Note:</strong>
                {activeModalProduct.b2bHighlight}
              </div>

              {/* Technical Specifications Table */}
              <div>
                <h4 className="text-xs uppercase tracking-widest font-semibold text-forest mb-3 flex items-center gap-2">
                  <FlaskConical className="w-4 h-4 text-gold-dark" />
                  <span>Chemical & Physical Specifications</span>
                </h4>
                <div className="border border-charcoal-border bg-ivory">
                  <table className="w-full text-xs text-left">
                    <tbody>
                      {Object.entries(activeModalProduct.specs).map(([key, val], idx) => (
                        <tr key={key} className={idx % 2 === 1 ? 'bg-white' : 'bg-ivory'}>
                          <td className="py-2.5 px-4 font-semibold uppercase tracking-wider text-charcoal-muted w-1/3 border-b border-charcoal-border/50">
                            {key.replace(/([A-Z])/g, ' $1')}
                          </td>
                          <td className="py-2.5 px-4 font-mono text-charcoal border-b border-charcoal-border/50">
                            {val}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Industrial Applications List */}
              <div>
                <h4 className="text-xs uppercase tracking-widest font-semibold text-forest mb-2">
                  Target Commercial Applications:
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  {activeModalProduct.applications.map((app, i) => (
                    <div key={i} className="flex items-start gap-2 bg-ivory p-2 border border-charcoal-border/60">
                      <CheckCircle2 className="w-3.5 h-3.5 text-agri shrink-0 mt-0.5" />
                      <span className="text-charcoal">{app}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Packaging Configurations */}
              <div>
                <h4 className="text-xs uppercase tracking-widest font-semibold text-forest mb-2">
                  Standard Industrial Packaging:
                </h4>
                <ul className="list-disc list-inside text-xs text-charcoal-muted space-y-1">
                  {activeModalProduct.packaging.map((pkg, i) => (
                    <li key={i}>{pkg}</li>
                  ))}
                </ul>
              </div>

              {/* Modal Buttons */}
              <div className="pt-4 border-t border-charcoal-border flex flex-wrap items-center justify-between gap-3">
                <button
                  onClick={() => handleDownloadTDS(activeModalProduct)}
                  className="px-4 py-2.5 bg-ivory hover:bg-charcoal-border text-charcoal text-xs uppercase tracking-wider font-semibold border border-charcoal-border inline-flex items-center gap-2"
                >
                  <Download className="w-3.5 h-3.5 text-gold-dark" />
                  <span>Download Spec Sheet (PDF)</span>
                </button>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() => {
                      setActiveModalProduct(null);
                      onOpenInquireWithProduct(activeModalProduct.name, 'Product Lab Sample Request');
                    }}
                    className="px-5 py-2.5 bg-forest text-white hover:bg-forest-800 text-xs uppercase tracking-wider font-semibold transition-colors"
                  >
                    Request Sample & Quote
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
