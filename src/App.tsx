import { useState } from 'react';
import { CapabilitiesAndAbout } from './components/CapabilitiesAndAbout';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { InquirySection } from './components/InquirySection';
import { Navbar } from './components/Navbar';
import { ProductCatalog } from './components/ProductCatalog';
import { ProductMonographModal } from './components/ProductMonographModal';
import { VisualAidModal } from './components/VisualAidModal';
import { Product, PRODUCTS } from './data/products';

export default function App() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [shortlistIds, setShortlistIds] = useState<string[]>([]);
  const [visualAidOpen, setVisualAidOpen] = useState(false);

  const handleToggleShortlist = (productId: string) => {
    setShortlistIds((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId],
    );
  };

  const scrollToInquiry = () => {
    const el = document.getElementById('inquiry');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#081517] text-slate-100">
      <Navbar
        shortlistCount={shortlistIds.length}
        onNavigateInquiry={scrollToInquiry}
      />

      <main>
        <HeroSection
          onSelectProduct={setSelectedProduct}
          onOpenVisualAid={() => setVisualAidOpen(true)}
        />

        <ProductCatalog
          onSelectProduct={setSelectedProduct}
          shortlistIds={shortlistIds}
          onToggleShortlist={handleToggleShortlist}
        />

        <CapabilitiesAndAbout onOpenVisualAid={() => setVisualAidOpen(true)} />

        <InquirySection
          shortlistIds={shortlistIds}
          onToggleShortlist={handleToggleShortlist}
          onClearShortlist={() => setShortlistIds([])}
        />
      </main>

      <Footer onOpenVisualAid={() => setVisualAidOpen(true)} />

      <ProductMonographModal
        product={selectedProduct}
        allProducts={PRODUCTS}
        onSelectProduct={setSelectedProduct}
        onClose={() => setSelectedProduct(null)}
        isShortlisted={selectedProduct ? shortlistIds.includes(selectedProduct.id) : false}
        onToggleShortlist={handleToggleShortlist}
        onProceedToInquiry={scrollToInquiry}
      />

      <VisualAidModal
        open={visualAidOpen}
        onClose={() => setVisualAidOpen(false)}
        onSelectProduct={setSelectedProduct}
      />
    </div>
  );
}
