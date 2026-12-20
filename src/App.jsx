import { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import Header from './components/Header';
import SiteFooter from './components/SiteFooter';
import FloatingWhatsAppButton from './components/FloatingWhatsAppButton';
import HomePage from './pages/HomePage';
import MenuPage from './pages/MenuPage';
import GiftBoxesPage from './pages/GiftBoxesPage';
import FunctionsPage from './pages/FunctionsPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import VisitPage from './pages/VisitPage';
import ProductDetailsPage from './pages/ProductDetailsPage';
import NotFoundPage from './pages/NotFoundPage';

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
      </main>
      <SiteFooter />
      <FloatingWhatsAppButton />
    </div>
  );
}
