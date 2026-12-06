import { useEffect, useState } from 'react';
import { CapabilitiesAndAbout } from './components/CapabilitiesAndAbout';
import { Footer } from './components/Footer';
import { FoundingMembersPage } from './components/FoundingMembersPage';
import { HeroSection } from './components/HeroSection';
import { InquirySection } from './components/InquirySection';
import { MissionVisionPage } from './components/MissionVisionPage';
import { Navbar, PageView } from './components/Navbar';
import { ProductCatalog } from './components/ProductCatalog';
import { ProductMonographModal } from './components/ProductMonographModal';
import { VisualAidModal } from './components/VisualAidModal';
import { Product, PRODUCTS } from './data/products';

function getPageFromHash(): PageView {
  if (typeof window === 'undefined') return 'home';
  const hash = window.location.hash;
  if (hash === '#founding-members') return 'founding-members';
  if (hash === '#mission-vision') return 'mission-vision';
  return 'home';
}

export default function App() {
  const [activePage, setActivePage] = useState<PageView>(getPageFromHash);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [shortlistIds, setShortlistIds] = useState<string[]>([]);
  const [visualAidOpen, setVisualAidOpen] = useState(false);

  useEffect(() => {
    const handleHashChange = () => {
      const nextPage = getPageFromHash();
      setActivePage(nextPage);
      if (nextPage !== 'home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleToggleShortlist = (productId: string) => {
    setShortlistIds((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId],
    );
  };

  const navigateToPage = (page: PageView, sectionId?: string) => {
    setActivePage(page);

    if (page === 'founding-members') {
      window.history.pushState(null, '', '#founding-members');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (page === 'mission-vision') {
      window.history.pushState(null, '', '#mission-vision');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (sectionId) {
      window.history.pushState(null, '', `#${sectionId}`);
      requestAnimationFrame(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      });
    } else {
      window.history.pushState(null, '', '#top');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const scrollToInquiry = () => {
    navigateToPage('home', 'inquiry');
  };

  return (
    <div className="min-h-screen bg-[#081517] text-slate-100">
      <Navbar
        activePage={activePage}
        shortlistCount={shortlistIds.length}
        onNavigatePage={navigateToPage}
        onNavigateInquiry={scrollToInquiry}
      />

      <main>
        {activePage === 'founding-members' ? (
          <FoundingMembersPage
            onNavigateHome={(sectionId) => navigateToPage('home', sectionId)}
            onNavigateMission={() => navigateToPage('mission-vision')}
          />
        ) : activePage === 'mission-vision' ? (
          <MissionVisionPage
            onNavigateHome={(sectionId) => navigateToPage('home', sectionId)}
            onNavigateFounders={() => navigateToPage('founding-members')}
          />
        ) : (
          <>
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
          </>
        )}
      </main>

      <Footer
        onOpenVisualAid={() => setVisualAidOpen(true)}
        onNavigatePage={navigateToPage}
      />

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
