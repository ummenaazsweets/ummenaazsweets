import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ChevronRight, Minus, Plus, ShieldCheck } from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/business';
import { getProductBySlug, getRelatedProducts } from '../data/products';
import { logEnquiryToServer } from '../services/enquiryApi';
import {
  buildAvailabilityEnquiryMessage,
  buildProductEnquiryMessage,
  buildWhatsAppUrl,
  formatRupees,
} from '../utils/whatsappBuilder';
import SweetCard from '../components/SweetCard';
import WhatsAppIcon from '../components/WhatsAppIcon';

export default function ProductDetailsPage() {
  const { slug } = useParams();
  const product = getProductBySlug(slug);

  const [selectedOption, setSelectedOption] = useState(
    product?.defaultOption || product?.supportedOptions?.[0] || 'piece'
  );
  const [quantity, setQuantity] = useState(product?.defaultQty || 1);

  useEffect(() => {
    if (product) {
      setSelectedOption(product.defaultOption || product.supportedOptions?.[0] || 'piece');
      setQuantity(product.defaultQty || 1);
    }
  }, [product]);

  if (!product) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-20 text-center space-y-4">
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-brand">
          Sweet Not Found
        </h1>
        <p className="text-ink-soft">
          The sweet you are looking for could not be found in our catalogue.
        </p>
        <Link
          to="/menu"
          className="inline-flex min-h-[46px] px-6 py-2.5 items-center justify-center rounded-full bg-brand text-white text-sm font-semibold hover:bg-brand-dark transition-colors"
        >
          Back to Our Menu
        </Link>
      </div>
    );
  }

  const minQty = product.minQty || 1;
  const safeQty = Math.max(minQty, Math.floor(Number(quantity) || minQty));
  const unitPrice = product.pricing?.[selectedOption] ?? null;
  const showPrice = product.isAvailable && !product.hidePrice && typeof unitPrice === 'number';
  const estimatedTotal = showPrice ? unitPrice * safeQty : null;
  const related = getRelatedProducts(product, 2);

  const whatsappUrl = buildWhatsAppUrl(
    product.isAvailable
      ? buildProductEnquiryMessage({
          product,
          option: selectedOption,
          quantity: safeQty,
        })
      : buildAvailabilityEnquiryMessage(product.name)
  );

  const handleEnquiryClick = () => {
    if (!product.isAvailable) return;
    logEnquiryToServer({
      source: 'product_card',
      items: [
        {
          productId: product.id,
          option: selectedOption,
          quantity: safeQty,
        },
      ],
    });
  };

  return (
    <div className="py-8 sm:py-12 bg-ivory">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-12">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-1.5 text-sm text-ink-soft flex-wrap"
        >
          <Link to="/" className="hover:text-brand">
            Home
          </Link>
          <ChevronRight className="w-4 h-4" aria-hidden="true" />
          <Link to="/menu" className="hover:text-brand">
            Menu
          </Link>
          <ChevronRight className="w-4 h-4" aria-hidden="true" />
          <span className="font-semibold text-brand">{product.name}</span>
        </nav>

        <div className="rounded-[2.25rem] bg-white border border-line shadow-card overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-6 bg-surface aspect-square lg:aspect-auto min-h-[280px] relative">
            {product.image ? (
              <picture className="block w-full h-full">
                {product.webpImage && (
                  <source srcSet={product.webpImage} type="image/webp" />
                )}
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </picture>
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center">
                <span className="font-serif text-2xl font-bold text-brand">
                  {product.name}
                </span>
                <span className="text-sm text-ink-soft mt-1">Photo coming soon</span>
              </div>
            )}
            {product.badge && (
              <span className="absolute top-4 left-4 px-3.5 py-1 rounded-full bg-gold-soft text-gold border border-gold/25 text-xs font-semibold">
                {product.badge}
              </span>
            )}
          </div>

          <div className="lg:col-span-6 p-6 sm:p-10 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div>
                <h1 className="font-serif text-3xl sm:text-4xl font-bold text-brand">
                  {product.name}
                </h1>
                {product.subtitle && (
                  <p className="text-sm font-semibold text-gold mt-1">
                    {product.subtitle}
                  </p>
                )}
              </div>

              <p className="text-base text-ink-soft leading-relaxed">
                {product.description}
              </p>

              {showPrice ? (
                <div className="p-4 rounded-2xl bg-surface border border-line flex items-baseline justify-between">
                  <span className="text-sm font-medium text-ink-soft">
                    Indicative Price ({selectedOption === 'box' ? 'Box' : 'Piece'})
                  </span>
                  <span className="font-serif text-2xl font-bold text-brand">
                    {formatRupees(unitPrice)}
                  </span>
                </div>
              ) : (
                <div className="p-4 rounded-2xl bg-gold-soft/50 border border-gold/25 text-sm font-medium text-ink">
                  Pricing and bulk preparation timing are confirmed directly on WhatsApp.
                </div>
              )}

              {product.isAvailable && product.supportedOptions?.length > 1 && (
                <div className="flex gap-2">
                  {product.supportedOptions.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setSelectedOption(opt)}
                      className={`min-h-[42px] px-5 rounded-full text-sm font-semibold border transition-colors cursor-pointer ${
                        selectedOption === opt
                          ? 'bg-brand text-white border-brand'
                          : 'bg-white text-ink border-line hover:bg-surface'
                      }`}
                    >
                      {opt === 'box' ? 'Box' : 'Piece'}
                    </button>
                  ))}
                </div>
              )}

              {product.isAvailable && (
                <div className="flex items-center gap-3">
                  <span className="text-sm font-medium text-ink-soft">Quantity:</span>
                  <div className="inline-flex items-center rounded-full border border-line bg-ivory p-1">
                    <button
                      type="button"
                      onClick={() => setQuantity(Math.max(minQty, safeQty - 1))}
                      aria-label="Decrease quantity"
                      className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-surface cursor-pointer"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <input
                      type="number"
                      min={minQty}
                      value={safeQty}
                      onChange={(e) => setQuantity(e.target.value)}
                      aria-label="Quantity"
                      className="w-16 text-center font-semibold bg-transparent text-ink"
                    />
                    <button
                      type="button"
                      onClick={() => setQuantity(safeQty + 1)}
                      aria-label="Increase quantity"
                      className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-surface cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                  {estimatedTotal !== null && (
                    <span className="text-sm font-semibold text-brand">
                      Est. {formatRupees(estimatedTotal)}
                    </span>
                  )}
                </div>
              )}
            </div>

            <div className="space-y-3 pt-4 border-t border-line">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleEnquiryClick}
                className="w-full min-h-[50px] px-6 py-3 inline-flex items-center justify-center gap-2.5 rounded-full bg-whatsapp hover:bg-whatsapp-dark text-white text-base font-semibold shadow-whatsapp transition-colors"
              >
                <WhatsAppIcon className="w-5 h-5" />
                <span>Enquire on WhatsApp</span>
              </a>
              <p className="inline-flex items-center gap-1.5 text-xs text-ink-soft">
                <ShieldCheck className="w-4 h-4 text-gold shrink-0" aria-hidden="true" />
                <span>
                  Prepared by {BUSINESS_CONFIG.manufacturer} • FSSAI {BUSINESS_CONFIG.fssaiNumber}
                </span>
              </p>
            </div>
          </div>
        </div>

        {related.length > 0 && (
          <div className="space-y-6">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-brand">
              More Sweets from Our Counter
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {related.map((item) => (
                <SweetCard key={item.id} product={item} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
