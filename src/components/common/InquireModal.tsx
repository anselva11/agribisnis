import React, { useState, useEffect } from 'react';
import { X, CheckCircle, Building2, Mail, Globe, Send, ShieldCheck, FileText } from 'lucide-react';
import { PRODUCTS } from '../../data/products';

interface InquireModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultProduct?: string;
  defaultInquiryType?: string;
}

export const InquireModal: React.FC<InquireModalProps> = ({
  isOpen,
  onClose,
  defaultProduct = '',
  defaultInquiryType = 'B2B Commercial Quotation'
}) => {
  const [formData, setFormData] = useState({
    fullName: '',
    companyName: '',
    businessEmail: '',
    phone: '',
    country: '',
    product: defaultProduct,
    volumeRequirement: '',
    inquiryType: defaultInquiryType,
    deliveryTerms: 'FOB Tanjung Priok, Indonesia',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (defaultProduct) {
      setFormData(prev => ({ ...prev, product: defaultProduct }));
    }
    if (defaultInquiryType) {
      setFormData(prev => ({ ...prev, inquiryType: defaultInquiryType }));
    }
  }, [defaultProduct, defaultInquiryType]);

  if (!isOpen) return null;

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.fullName.trim()) newErrors.fullName = 'Contact name is required';
    if (!formData.companyName.trim()) newErrors.companyName = 'Company name is required';
    if (!formData.businessEmail.trim()) {
      newErrors.businessEmail = 'Business email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.businessEmail)) {
      newErrors.businessEmail = 'Please provide a valid corporate email';
    }
    if (!formData.country.trim()) newErrors.country = 'Destination country is required';
    if (!formData.product) newErrors.product = 'Please select a product of interest';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1200);
  };

  const handleReset = () => {
    setIsSuccess(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-forest-950/80 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Modal Dialog */}
      <div className="relative bg-white border border-charcoal-border rounded-none shadow-2xl max-w-2xl w-full p-6 sm:p-8 z-10 max-h-[90vh] overflow-y-auto text-charcoal">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 text-charcoal-light hover:text-forest transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {isSuccess ? (
          <div className="text-center py-10 px-4">
            <div className="w-16 h-16 bg-agri/10 text-agri rounded-full flex items-center justify-center mx-auto mb-5">
              <CheckCircle className="w-10 h-10" />
            </div>
            <span className="text-xs uppercase tracking-[0.2em] font-semibold text-gold-dark">
              Corporate Desk Acknowledged
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl text-forest-950 mt-2 mb-3">
              Inquiry Successfully Registered
            </h3>
            <p className="text-charcoal-muted max-w-md mx-auto text-sm leading-relaxed mb-6">
              Thank you for contacting <strong className="text-forest">PT Agrinusa Industri Indonesia</strong>. Our commercial and technical export desk will review your product inquiry and provide specifications and indicative pricing within one business day.
            </p>
            <div className="bg-ivory p-4 border border-charcoal-border text-xs text-charcoal-muted max-w-md mx-auto text-left mb-6 space-y-1">
              <div><strong className="text-charcoal">Reference Company:</strong> {formData.companyName}</div>
              <div><strong className="text-charcoal">Product:</strong> {formData.product}</div>
              <div><strong className="text-charcoal">Corporate Email:</strong> {formData.businessEmail}</div>
              <div><strong className="text-charcoal">Destination:</strong> {formData.country}</div>
            </div>
            <button
              onClick={handleReset}
              className="px-6 py-2.5 bg-forest text-white hover:bg-forest-800 transition-colors text-xs font-semibold uppercase tracking-wider"
            >
              Close Window
            </button>
          </div>
        ) : (
          <div>
            <div className="border-b border-charcoal-border pb-4 mb-6">
              <div className="flex items-center gap-2 text-xs font-semibold text-gold-dark uppercase tracking-widest mb-1">
                <Building2 className="w-4 h-4" />
                <span>B2B Commercial & Technical Desk</span>
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl text-forest-950">
                Institutional Product Inquiry
              </h2>
              <p className="text-xs sm:text-sm text-charcoal-muted mt-1">
                PT Agrinusa Industri Indonesia — Supply Contracts, Technical Datasheets & Container Specifications.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-muted mb-1">
                    Contact Name *
                  </label>
                  <input
                    type="text"
                    value={formData.fullName}
                    onChange={e => setFormData({ ...formData, fullName: e.target.value })}
                    placeholder="e.g. Robert Van Der Beek"
                    className={`w-full px-3.5 py-2.5 text-sm bg-ivory border ${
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
                    placeholder="e.g. Apex Global Ingredients B.V."
                    className={`w-full px-3.5 py-2.5 text-sm bg-ivory border ${
                      errors.companyName ? 'border-red-500' : 'border-charcoal-border'
                    } focus:outline-none focus:border-forest text-charcoal`}
                  />
                  {errors.companyName && <p className="text-red-500 text-xs mt-1">{errors.companyName}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-muted mb-1">
                    Corporate Business Email *
                  </label>
                  <input
                    type="email"
                    value={formData.businessEmail}
                    onChange={e => setFormData({ ...formData, businessEmail: e.target.value })}
                    placeholder="procurement@company.com"
                    className={`w-full px-3.5 py-2.5 text-sm bg-ivory border ${
                      errors.businessEmail ? 'border-red-500' : 'border-charcoal-border'
                    } focus:outline-none focus:border-forest text-charcoal`}
                  />
                  {errors.businessEmail && <p className="text-red-500 text-xs mt-1">{errors.businessEmail}</p>}
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-muted mb-1">
                    Country of Port Destination *
                  </label>
                  <input
                    type="text"
                    value={formData.country}
                    onChange={e => setFormData({ ...formData, country: e.target.value })}
                    placeholder="e.g. Netherlands / Rotterdam Port"
                    className={`w-full px-3.5 py-2.5 text-sm bg-ivory border ${
                      errors.country ? 'border-red-500' : 'border-charcoal-border'
                    } focus:outline-none focus:border-forest text-charcoal`}
                  />
                  {errors.country && <p className="text-red-500 text-xs mt-1">{errors.country}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-muted mb-1">
                    Product Portfolio *
                  </label>
                  <select
                    value={formData.product}
                    onChange={e => setFormData({ ...formData, product: e.target.value })}
                    className={`w-full px-3.5 py-2.5 text-sm bg-ivory border ${
                      errors.product ? 'border-red-500' : 'border-charcoal-border'
                    } focus:outline-none focus:border-forest text-charcoal`}
                  >
                    <option value="">-- Select Agro Ingredient --</option>
                    {PRODUCTS.map(p => (
                      <option key={p.id} value={p.name}>
                        {p.name}
                      </option>
                    ))}
                    <option value="Multiple Products / Custom Specification">Multiple Products / Custom Specification</option>
                  </select>
                  {errors.product && <p className="text-red-500 text-xs mt-1">{errors.product}</p>}
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-muted mb-1">
                    Inquiry Intent
                  </label>
                  <select
                    value={formData.inquiryType}
                    onChange={e => setFormData({ ...formData, inquiryType: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-sm bg-ivory border border-charcoal-border focus:outline-none focus:border-forest text-charcoal"
                  >
                    <option value="B2B Commercial Quotation">B2B Commercial Quotation</option>
                    <option value="Technical Specification Sheet (TDS)">Technical Specification Sheet (TDS)</option>
                    <option value="Product Lab Sample Request">Product Lab Sample Request</option>
                    <option value="Long-Term Volume Supply Contract">Long-Term Volume Supply Contract</option>
                    <option value="Facility & Quality Audit Verification">Facility & Quality Audit Verification</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-muted mb-1">
                    Estimated Volume / Frequency
                  </label>
                  <input
                    type="text"
                    value={formData.volumeRequirement}
                    onChange={e => setFormData({ ...formData, volumeRequirement: e.target.value })}
                    placeholder="e.g. 1x 20ft FCL monthly / 50 MT"
                    className="w-full px-3.5 py-2.5 text-sm bg-ivory border border-charcoal-border focus:outline-none focus:border-forest text-charcoal"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-muted mb-1">
                    Preferred Incoterms
                  </label>
                  <select
                    value={formData.deliveryTerms}
                    onChange={e => setFormData({ ...formData, deliveryTerms: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-sm bg-ivory border border-charcoal-border focus:outline-none focus:border-forest text-charcoal"
                  >
                    <option value="FOB Tanjung Priok, Indonesia">FOB Tanjung Priok, Indonesia</option>
                    <option value="FOB Belawan / Tanjung Perak">FOB Belawan / Tanjung Perak</option>
                    <option value="CFR Destination Port">CFR Destination Port</option>
                    <option value="CIF Destination Port">CIF Destination Port</option>
                    <option value="Ex-Works Processing Plant">Ex-Works Processing Plant</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-muted mb-1">
                  Technical Specifications or Notes
                </label>
                <textarea
                  rows={3}
                  value={formData.message}
                  onChange={e => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Specify fat percentage, particle sizing, packaging preference, or testing criteria..."
                  className="w-full px-3.5 py-2.5 text-sm bg-ivory border border-charcoal-border focus:outline-none focus:border-forest text-charcoal"
                />
              </div>

              <div className="flex items-center gap-2 text-xs text-charcoal-muted pt-2">
                <ShieldCheck className="w-4 h-4 text-agri shrink-0" />
                <span>Confidential corporate inquiry. Direct communications handled by PT Agrinusa Industri Indonesia.</span>
              </div>

              <div className="pt-3 flex items-center justify-end gap-3 border-t border-charcoal-border">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-charcoal hover:text-forest transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-6 py-2.5 bg-forest text-white hover:bg-forest-800 transition-colors text-xs font-semibold uppercase tracking-wider inline-flex items-center gap-2 disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <span>Processing Submission...</span>
                  ) : (
                    <>
                      <span>Submit Corporate Inquiry</span>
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
  );
};
