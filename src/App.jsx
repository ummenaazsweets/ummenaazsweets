import { Suspense, lazy, useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import Header from './components/Header';
import SiteFooter from './components/SiteFooter';
import FloatingWhatsAppButton from './components/FloatingWhatsAppButton';
import HomePage from './pages/HomePage';

const MenuPage = lazy(() => import('./pages/MenuPage'));
const GiftBoxesPage = lazy(() => import('./pages/GiftBoxesPage'));
const FunctionsPage = lazy(() => import('./pages/FunctionsPage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const VisitPage = lazy(() => import('./pages/VisitPage'));
const ProductDetailsPage = lazy(() => import('./pages/ProductDetailsPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-ivory text-ink">
      <ScrollToTop />
      <Header />
      <main className="flex-1">
        <Suspense
          fallback={
            <div className="py-16 text-center text-sm text-ink-soft">
              Loading page...
            </div>
          }
        >
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/menu" element={<MenuPage />} />
            <Route path="/gift-boxes" element={<GiftBoxesPage />} />
            <Route path="/functions" element={<FunctionsPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/visit" element={<VisitPage />} />
            <Route path="/product/:slug" element={<ProductDetailsPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </main>
      <SiteFooter />
      <FloatingWhatsAppButton />
    </div>
  );
}
