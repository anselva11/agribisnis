import React, { useState, useEffect } from 'react';
import { PageId, Product } from './types';
import { Header } from './components/common/Header';
import { Footer } from './components/common/Footer';
import { InquireModal } from './components/common/InquireModal';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { OrganizationPage } from './pages/OrganizationPage';
import { BusinessPage } from './pages/BusinessPage';
import { ProductsPage } from './pages/ProductsPage';
import { ManufacturingPage } from './pages/ManufacturingPage';
import { SustainabilityPage } from './pages/SustainabilityPage';
import { GlobalMarketsPage } from './pages/GlobalMarketsPage';
import { NewsPage } from './pages/NewsPage';
import { ContactPage } from './pages/ContactPage';

export function App() {
  const [currentPage, setCurrentPage] = useState<PageId>('home');
  const [isInquireModalOpen, setIsInquireModalOpen] = useState(false);
  const [modalDefaultProduct, setModalDefaultProduct] = useState('');
  const [modalDefaultInquiryType, setModalDefaultInquiryType] = useState('B2B Commercial Quotation');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Sync hash routing
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '') as PageId;
      const validPages: PageId[] = [
        'home', 'about', 'organization', 'business', 'products', 
        'manufacturing', 'sustainability', 'markets', 'news', 'contact'
      ];
      if (validPages.includes(hash)) {
        setCurrentPage(hash);
      }
    };

    if (window.location.hash) {
      handleHashChange();
    }

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleNavigate = (page: PageId) => {
    setCurrentPage(page);
    window.location.hash = page;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenInquireWithProduct = (productName: string, inquiryType = 'B2B Commercial Quotation') => {
    setModalDefaultProduct(productName);
    setModalDefaultInquiryType(inquiryType);
    setIsInquireModalOpen(true);
  };

  const handleOpenGeneralInquire = () => {
    setModalDefaultProduct('');
    setModalDefaultInquiryType('B2B Commercial Quotation');
    setIsInquireModalOpen(true);
  };

  const handleSelectProduct = (product: Product) => {
    setSelectedProduct(product);
  };

  return (
    <div className="min-h-screen flex flex-col bg-ivory text-charcoal font-sans antialiased selection:bg-gold/25 selection:text-forest-950">
      {/* Official Header with Logo */}
      <Header
        currentPage={currentPage}
        onNavigate={handleNavigate}
        onOpenInquire={handleOpenGeneralInquire}
      />

      {/* Main Page Content */}
      <main className="flex-1 w-full">
        {currentPage === 'home' && (
          <HomePage
            onNavigate={handleNavigate}
            onOpenInquireWithProduct={handleOpenInquireWithProduct}
            onSelectProduct={handleSelectProduct}
          />
        )}
        {currentPage === 'about' && (
          <AboutPage
            onNavigate={handleNavigate}
            onOpenInquire={handleOpenGeneralInquire}
          />
        )}
        {currentPage === 'organization' && (
          <OrganizationPage
            onNavigate={handleNavigate}
            onOpenInquire={handleOpenGeneralInquire}
          />
        )}
        {currentPage === 'business' && (
          <BusinessPage
            onNavigate={handleNavigate}
            onOpenInquire={handleOpenGeneralInquire}
          />
        )}
        {currentPage === 'products' && (
          <ProductsPage
            onNavigate={handleNavigate}
            onOpenInquireWithProduct={handleOpenInquireWithProduct}
            selectedProductState={selectedProduct}
          />
        )}
        {currentPage === 'manufacturing' && (
          <ManufacturingPage
            onNavigate={handleNavigate}
            onOpenInquire={handleOpenGeneralInquire}
          />
        )}
        {currentPage === 'sustainability' && (
          <SustainabilityPage
            onNavigate={handleNavigate}
            onOpenInquire={handleOpenGeneralInquire}
          />
        )}
        {currentPage === 'markets' && (
          <GlobalMarketsPage
            onNavigate={handleNavigate}
            onOpenInquire={handleOpenGeneralInquire}
          />
        )}
        {currentPage === 'news' && (
          <NewsPage
            onNavigate={handleNavigate}
            onOpenInquire={handleOpenGeneralInquire}
          />
        )}
        {currentPage === 'contact' && (
          <ContactPage
            onNavigate={handleNavigate}
          />
        )}
      </main>

      {/* Official Footer with Logo and Institutional Placeholders */}
      <Footer
        onNavigate={handleNavigate}
        onOpenInquire={handleOpenGeneralInquire}
      />

      {/* Fast Inquire / Request Quotation Modal */}
      <InquireModal
        isOpen={isInquireModalOpen}
        onClose={() => setIsInquireModalOpen(false)}
        defaultProduct={modalDefaultProduct}
        defaultInquiryType={modalDefaultInquiryType}
      />
    </div>
  );
}

export default App;
