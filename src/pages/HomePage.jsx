import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, Sparkles } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import HeroSection from '../components/HeroSection';
import SweetCard from '../components/SweetCard';
import TrustRowSection from '../components/TrustRowSection';
import WhatsAppIcon from '../components/WhatsAppIcon';
import {
  buildProductEnquiryMessage,
  buildWhatsAppUrl,
  formatRupees,
} from '../utils/whatsappBuilder';

export default function HomePage() {
  const dailySweets = PRODUCTS.filter(
    (item) => item.isAvailable && !item.isBulkSpecial
  );
  const bestsellers = dailySweets.slice(0, 3);

  return (
    <>
      <HeroSection />

      {/* Bestsellers in Kalaburagi (3 cards, Gulab Jamun #1) */}
      <section className="py-10 sm:py-14 bg-surface border-y border-line">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold">
                Customer favourites
              </p>
              <h2 className="font-serif text-2xl sm:text-4xl font-bold text-brand mt-1">
                Bestsellers in Kalaburagi
              </h2>
            </div>
            <Link
              to="/menu"
              className="w-fit min-h-[44px] px-5 py-2 inline-flex items-center gap-2 rounded-full bg-brand hover:bg-brand-dark text-white text-sm font-semibold transition-colors"
            >
              <span>View Full Menu</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {bestsellers.map((product, index) => {
              const isGulabJamun = product.id === 'gulab-jamun' || index === 0;
              const boxPrice = product.pricing?.box;
              const piecePrice = product.pricing?.piece;
              const waUrl = buildWhatsAppUrl(
                buildProductEnquiryMessage({
                  product,
                  option: product.defaultOption || 'box',
                  quantity: product.defaultQty || 1,
                })
              );

              return (
                <article
                  key={product.id}
                  className="rounded-[2rem] bg-white border border-line shadow-card overflow-hidden flex flex-col"
                >
                  <div className="relative aspect-[4/3] bg-surface overflow-hidden">
                    <picture className="block w-full h-full">
                      {product.webpImage && (
                        <source
                          srcSet={
                            product.webpSmallImage
                              ? `${product.webpSmallImage} 400w, ${product.webpImage} 640w`
                              : product.webpImage
                          }
                          sizes="(max-width: 767px) 92vw, 360px"
                          type="image/webp"
                        />
                      )}
                      <img
                        src={product.image}
                        alt={product.name}
                        width="640"
                        height="480"
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover"
                      />
                    </picture>
                    <span
                      className={`absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-semibold shadow-sm ${
                        isGulabJamun
                          ? 'bg-brand text-[#fbbf24] border border-gold/50'
                          : 'bg-gold-soft text-brand border border-gold/30'
                      }`}
                    >
                      {isGulabJamun ? 'Bestseller | Most Loved' : product.badge || 'Fresh Today'}
                    </span>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                    <div>
                      <h3 className="font-serif text-xl sm:text-2xl font-bold text-brand">
                        <Link to={`/product/${product.slug}`} className="hover:underline">
                          {product.name}
                        </Link>
                      </h3>
                      <p className="text-base sm:text-lg font-bold text-ink mt-1">
                        {typeof boxPrice === 'number' && typeof piecePrice === 'number'
                          ? `${formatRupees(boxPrice)} / box (${product.boxPieces} pcs) • ${formatRupees(piecePrice)} / piece`
                          : typeof piecePrice === 'number'
                            ? `${formatRupees(piecePrice)} / piece`
                            : 'Enquire on WhatsApp'}
                      </p>
                      <p className="text-sm text-ink-soft mt-1.5 leading-relaxed">
                        {product.shortDescription}
                      </p>
                    </div>

                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full min-h-[46px] px-4 py-2.5 inline-flex items-center justify-center gap-2 rounded-full bg-whatsapp hover:bg-whatsapp-dark text-white text-sm sm:text-base font-semibold shadow-whatsapp transition-colors"
                    >
                      <WhatsAppIcon className="w-4 h-4 shrink-0" />
                      <span>Order on WhatsApp</span>
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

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
                Hagarga Cross, Kalaburagi — check daily timings (10 AM - 10 PM), phone contact, and message us on WhatsApp for the exact pickup location.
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
