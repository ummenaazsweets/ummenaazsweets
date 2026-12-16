import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, Sparkles } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import HeroSection from '../components/HeroSection';
import SweetCard from '../components/SweetCard';
import TrustRowSection from '../components/TrustRowSection';

export default function HomePage() {
  const dailySweets = PRODUCTS.filter(
    (item) => item.isAvailable && !item.isBulkSpecial
  );

  return (
    <>
      <HeroSection />

      {/* Daily Sweets Preview */}
      <section className="py-12 sm:py-16 bg-ivory">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold">
                Fresh daily sweets
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-brand mt-1.5">
                Our Signature Mithai
              </h2>
              <p className="text-base sm:text-lg text-ink-soft mt-1">
                Available by the piece or packed box — pick yours and enquire on WhatsApp.
              </p>
            </div>

            <Link
              to="/menu"
              className="min-h-[46px] px-6 py-2.5 inline-flex items-center justify-center gap-2 rounded-full bg-brand hover:bg-brand-dark text-white text-sm sm:text-base font-semibold shadow-card transition-colors shrink-0"
            >
              <span>Full Menu &amp; Search</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {dailySweets.map((product) => (
              <SweetCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      <TrustRowSection />

      {/* Functions & Store Visit Callout Cards */}
      <section className="py-12 sm:py-16 bg-ivory">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-[2.25rem] sm:rounded-[2.5rem] bg-gradient-to-br from-[#752020] via-brand to-[#551515] text-ivory p-6 sm:p-9 border border-brand-dark ring-1 ring-inset ring-gold/20 shadow-lift flex flex-col justify-between gap-6">
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-gold-soft">
                <Sparkles className="w-4 h-4" aria-hidden="true" />
                Weddings &amp; Dawat
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-ivory mt-2">
                Planning a Function?
              </h2>
              <p className="text-base text-ivory/85 mt-2 leading-relaxed">
                Order our Special Gulab Jamun or juicy syrup-soaked Balushahi in bulk counts from 50 to 1,000+ pieces.
              </p>
            </div>

            <Link
              to="/gift-boxes"
              className="w-fit min-h-[46px] px-6 py-2.5 inline-flex items-center gap-2 rounded-full bg-gold hover:bg-gold-dark text-white text-sm sm:text-base font-semibold shadow-card transition-colors"
            >
              <span>Gift Boxes &amp; Functions</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </Link>
          </div>

          <div className="rounded-[2.25rem] sm:rounded-[2.5rem] bg-white text-ink p-6 sm:p-9 border border-line shadow-card flex flex-col justify-between gap-6">
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-gold">
                <MapPin className="w-4 h-4" aria-hidden="true" />
                Kalaburagi Store
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-brand mt-2">
                Visit Our Shop
              </h2>
              <p className="text-base text-ink-soft mt-2 leading-relaxed">
                Find our Noorani Mohalla store address, opening hours, phone contact, and Google Maps directions.
              </p>
            </div>

            <Link
              to="/contact"
              className="w-fit min-h-[46px] px-6 py-2.5 inline-flex items-center gap-2 rounded-full bg-brand hover:bg-brand-dark text-white text-sm sm:text-base font-semibold transition-colors"
            >
              <span>Store Hours &amp; Contact</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
