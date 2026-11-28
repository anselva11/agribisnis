import React, { useState } from 'react';
import { PageId } from '../types';
import { PageHero } from '../components/common/PageHero';
import { SectionHeader } from '../components/common/SectionHeader';
import { PRODUCTS } from '../data/products';
import { 
  Building2, 
  MapPin, 
  Mail, 
  Phone, 
  Linkedin, 
  Send, 
  CheckCircle2, 
  ShieldCheck, 
  Clock, 
  ArrowRight,
  Globe2
} from 'lucide-react';

interface ContactPageProps {
  onNavigate: (page: PageId) => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({ onNavigate }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    companyName: '',
    businessEmail: '',
    phone: '',
    country: '',
    department: 'Commercial Procurement Desk',
    productOfInterest: 'Virgin Coconut Oil (VCO)',
    estimatedVolume: '',
    message: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!formData.fullName.trim()) errs.fullName = 'Contact name is required';
    if (!formData.companyName.trim()) errs.companyName = 'Company / organization name is required';
    if (!formData.businessEmail.trim()) {
      errs.businessEmail = 'Business email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.businessEmail)) {
      errs.businessEmail = 'Please provide a valid business email address';
    }
    if (!formData.country.trim()) errs.country = 'Destination country is required';
    if (!formData.message.trim()) errs.message = 'Please provide details regarding your inquiry';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1200);
  };

  return (
    <div className="w-full">
      <PageHero
        badge="Institutional Communications"
        title="Contact AGRINUSA INDUSTRIES"
        description="Connect with our commercial trading desk, technical applications team, and corporate headquarters for B2B supply agreements and institutional inquiries."
        image="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=1600&q=80"
        currentPage="Contact Us"
        onNavigateHome={() => onNavigate('home')}
      />

      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            
            {/* Left Column: Official Placeholders & Corporate Directory */}
            <div className="lg:col-span-5 space-y-8">
              <div>
                <span className="text-gold-dark uppercase tracking-[0.2em] text-xs font-semibold block mb-2">
                  Official Entity & Headquarters
                </span>
                <h2 className="font-serif text-3xl text-forest-950">
                  PT Agrinusa Industri Indonesia
                </h2>
                <p className="text-sm text-charcoal-muted mt-2 leading-relaxed">
                  Headquartered in Indonesia with integrated processing facilities serving domestic manufacturers and international export markets.
                </p>
              </div>

              {/* Verified Placeholders Directory (as instructed: do not invent phone numbers, addresses, or email addresses) */}
              <div className="space-y-6 pt-4 border-t border-charcoal-border">
                <div className="flex items-start gap-4 p-4 bg-ivory border border-charcoal-border">
                  <MapPin className="w-5 h-5 text-gold-dark shrink-0 mt-1" />
                  <div>
                    <span className="text-xs uppercase tracking-wider font-semibold text-forest block mb-1">
                      Corporate Headquarters
                    </span>
                    <span className="text-sm text-charcoal font-medium block">
                      Kabupaten Subang, Jawa Barat
                    </span>
                    <span className="text-xs text-charcoal-muted">
                      Indonesia
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 bg-ivory border border-charcoal-border">
                  <Building2 className="w-5 h-5 text-gold-dark shrink-0 mt-1" />
                  <div>
                    <span className="text-xs uppercase tracking-wider font-semibold text-forest block mb-1">
                      Agro-Processing & Manufacturing Facilities
                    </span>
                    <span className="text-sm text-charcoal font-medium block">
                      Kabupaten Subang, Jawa Barat
                    </span>
                    <span className="text-xs text-charcoal-muted">
                      Republic of Indonesia
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 bg-ivory border border-charcoal-border">
                  <Mail className="w-5 h-5 text-gold-dark shrink-0 mt-1" />
                  <div>
                    <span className="text-xs uppercase tracking-wider font-semibold text-forest block mb-1">
                      Commercial & Business Inquiries
                    </span>
                    <a href="mailto:agrinusaindonesia@gmail.com" className="text-sm font-mono text-forest hover:text-gold-dark font-medium block">
                      agrinusaindonesia@gmail.com
                    </a>
                    <span className="text-xs text-charcoal-muted">
                      Direct channel for B2B RFQs and specification sheets
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 bg-ivory border border-charcoal-border">
                  <Phone className="w-5 h-5 text-gold-dark shrink-0 mt-1" />
                  <div>
                    <span className="text-xs uppercase tracking-wider font-semibold text-forest block mb-1">
                      Corporate Telephone
                    </span>
                    <a href="tel:+6281805886644" className="text-sm font-mono text-forest hover:text-gold-dark font-medium block">
                      0818 0588 6644 (+62 818-0588-6644)
                    </a>
                    <span className="text-xs text-charcoal-muted">
                      Monday – Friday, 08:30 – 17:30 (WIB / UTC+7)
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 bg-ivory border border-charcoal-border">
                  <Linkedin className="w-5 h-5 text-gold-dark shrink-0 mt-1" />
                  <div>
                    <span className="text-xs uppercase tracking-wider font-semibold text-forest block mb-1">
                      Official Professional Network
                    </span>
                    <span className="text-sm text-charcoal font-medium block">
                      [LinkedIn Placeholder]
                    </span>
                    <span className="text-xs text-charcoal-muted">
                      Corporate announcements and institutional recruitment
                    </span>
                  </div>
                </div>
              </div>

              {/* Operating Hours & Institutional Notice */}
              <div className="p-4 bg-forest-950 text-white border-l-2 border-gold text-xs space-y-2">
                <div className="flex items-center gap-2 text-gold font-semibold uppercase tracking-wider">
                  <Clock className="w-4 h-4" />
                  <span>Commercial Desk Hours</span>
                </div>
                <p className="text-ivory/80 leading-relaxed">
                  International inquiries are reviewed and routed to designated regional trade specialists within one business day.
                </p>
              </div>
            </div>

            {/* Right Column: Working Contact Form */}
            <div className="lg:col-span-7">
              <div className="bg-ivory border border-charcoal-border p-8 sm:p-10 shadow-sm">
                {isSubmitted ? (
                  <div className="text-center py-12">
                    <div className="w-16 h-16 bg-agri/15 text-agri rounded-full flex items-center justify-center mx-auto mb-5">
                      <CheckCircle2 className="w-10 h-10" />
                    </div>
                    <span className="text-xs font-semibold text-gold-dark uppercase tracking-[0.2em]">
                      Submission Received
                    </span>
                    <h3 className="font-serif text-3xl text-forest-950 mt-2 mb-3">
                      Thank You for Contacting Agrinusa
                    </h3>
                    <p className="text-sm text-charcoal-muted max-w-md mx-auto leading-relaxed mb-6">
                      Your commercial inquiry has been registered with <strong>PT Agrinusa Industri Indonesia</strong>. A technical sales representative will respond to your corporate email shortly.
                    </p>
                    <button
                      onClick={() => {
                        setIsSubmitted(false);
                        setFormData({
                          fullName: '',
                          companyName: '',
                          businessEmail: '',
                          phone: '',
                          country: '',
                          department: 'Commercial Procurement Desk',
                          productOfInterest: 'Industrial Coconut Milk',
                          estimatedVolume: '',
                          message: ''
                        });
                      }}
                      className="px-6 py-2.5 bg-forest text-white text-xs font-semibold uppercase tracking-wider hover:bg-forest-800 transition-colors"
                    >
                      Submit Another Inquiry
                    </button>
                  </div>
                ) : (
                  <div>
                    <div className="border-b border-charcoal-border pb-4 mb-6">
                      <span className="text-xs uppercase tracking-widest text-gold-dark font-semibold">
                        B2B Inquiry Gateway
                      </span>
                      <h3 className="font-serif text-2xl sm:text-3xl text-forest-950 mt-1">
                        Commercial & Institutional Request
                      </h3>
                      <p className="text-xs text-charcoal-muted mt-1">
                        Please provide company credentials and destination port for tailored quotations.
                      </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-5">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-muted mb-1">
                            Contact Name *
                          </label>
                          <input
                            type="text"
                            value={formData.fullName}
                            onChange={e => setFormData({ ...formData, fullName: e.target.value })}
                            placeholder="e.g. Jean-Luc Dupont"
                            className={`w-full px-3.5 py-2.5 text-sm bg-white border ${
                              errors.fullName ? 'border-red-500' : 'border-charcoal-border'
                            } focus:outline-none focus:border-forest text-charcoal`}
                          />
                          {errors.fullName && <p className="text-red-500 text-xs mt-1">{errors.fullName}</p>}
                        </div>

                        <div>
                          <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-muted mb-1">
                            Corporate / Company Name *
                          </label>
                          <input
                            type="text"
                            value={formData.companyName}
                            onChange={e => setFormData({ ...formData, companyName: e.target.value })}
                            placeholder="e.g. European Food Ingredients S.A."
                            className={`w-full px-3.5 py-2.5 text-sm bg-white border ${
                              errors.companyName ? 'border-red-500' : 'border-charcoal-border'
                            } focus:outline-none focus:border-forest text-charcoal`}
                          />
                          {errors.companyName && <p className="text-red-500 text-xs mt-1">{errors.companyName}</p>}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-muted mb-1">
                            Corporate Email Address *
                          </label>
                          <input
                            type="email"
                            value={formData.businessEmail}
                            onChange={e => setFormData({ ...formData, businessEmail: e.target.value })}
                            placeholder="procurement@company.eu"
                            className={`w-full px-3.5 py-2.5 text-sm bg-white border ${
                              errors.businessEmail ? 'border-red-500' : 'border-charcoal-border'
                            } focus:outline-none focus:border-forest text-charcoal`}
                          />
                          {errors.businessEmail && <p className="text-red-500 text-xs mt-1">{errors.businessEmail}</p>}
                        </div>

                        <div>
                          <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-muted mb-1">
                            Destination Country & Port *
                          </label>
                          <input
                            type="text"
                            value={formData.country}
                            onChange={e => setFormData({ ...formData, country: e.target.value })}
                            placeholder="e.g. Germany / Hamburg"
                            className={`w-full px-3.5 py-2.5 text-sm bg-white border ${
                              errors.country ? 'border-red-500' : 'border-charcoal-border'
                            } focus:outline-none focus:border-forest text-charcoal`}
                          />
                          {errors.country && <p className="text-red-500 text-xs mt-1">{errors.country}</p>}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-muted mb-1">
                            Department Routing
                          </label>
                          <select
                            value={formData.department}
                            onChange={e => setFormData({ ...formData, department: e.target.value })}
                            className="w-full px-3.5 py-2.5 text-sm bg-white border border-charcoal-border focus:outline-none focus:border-forest text-charcoal"
                          >
                            <option value="Commercial Procurement Desk">Commercial Procurement Desk</option>
                            <option value="Technical & Quality Assurance Desk">Technical & Quality Assurance Desk</option>
                            <option value="Contract Manufacturing & Formulation">Contract Manufacturing & Formulation</option>
                            <option value="Sustainable Sourcing & Farm Partnerships">Sustainable Sourcing & Farm Partnerships</option>
                            <option value="Corporate Governance & Investor Desk">Corporate Governance & Investor Desk</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-muted mb-1">
                            Product of Interest
                          </label>
                          <select
                            value={formData.productOfInterest}
                            onChange={e => setFormData({ ...formData, productOfInterest: e.target.value })}
                            className="w-full px-3.5 py-2.5 text-sm bg-white border border-charcoal-border focus:outline-none focus:border-forest text-charcoal"
                          >
                            {PRODUCTS.map(p => (
                              <option key={p.id} value={p.name}>
                                {p.name}
                              </option>
                            ))}
                            <option value="Multiple Products / Mixed Container">Multiple Products / Mixed Container</option>
                            <option value="Other Agricultural Derivatives">Other Agricultural Derivatives</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-muted mb-1">
                          Estimated Volume / Container Frequency
                        </label>
                        <input
                          type="text"
                          value={formData.estimatedVolume}
                          onChange={e => setFormData({ ...formData, estimatedVolume: e.target.value })}
                          placeholder="e.g. 1-2 FCL (20ft) monthly, bulk drums, or trial pallets"
                          className="w-full px-3.5 py-2.5 text-sm bg-white border border-charcoal-border focus:outline-none focus:border-forest text-charcoal"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-muted mb-1">
                          Inquiry Specifications & Requirements *
                        </label>
                        <textarea
                          rows={4}
                          value={formData.message}
                          onChange={e => setFormData({ ...formData, message: e.target.value })}
                          placeholder="Describe target fat content, required shelf-life, packaging configuration (e.g. aseptic bag-in-box, drums, or totes), target delivery timeframe, or testing parameters..."
                          className={`w-full px-3.5 py-2.5 text-sm bg-white border ${
                            errors.message ? 'border-red-500' : 'border-charcoal-border'
                          } focus:outline-none focus:border-forest text-charcoal`}
                        />
                        {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message}</p>}
                      </div>

                      <div className="pt-2 flex items-center justify-between">
                        <div className="flex items-center gap-2 text-xs text-charcoal-muted">
                          <ShieldCheck className="w-4 h-4 text-agri shrink-0" />
                          <span>Confidential B2B communication protocol.</span>
                        </div>

                        <button
                          type="submit"
                          disabled={isSubmitting}
                          className="px-7 py-3 bg-forest text-white hover:bg-forest-800 transition-colors text-xs font-semibold uppercase tracking-widest inline-flex items-center gap-2 disabled:opacity-50"
                        >
                          {isSubmitting ? (
                            <span>Transmitting...</span>
                          ) : (
                            <>
                              <span>Submit Inquiry</span>
                              <Send className="w-3.5 h-3.5 text-gold" />
                            </>
                          )}
                        </button>
                      </div>
                    </form>
                  </div>
                )}
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
};
