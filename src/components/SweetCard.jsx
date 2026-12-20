import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Minus, Plus } from 'lucide-react';
import {
  buildProductEnquiryMessage,
  buildWhatsAppUrl,
  formatRupees,
} from '../utils/whatsappBuilder';
import WhatsAppIcon from './WhatsAppIcon';

export default function SweetCard({ product, horizontal = false }) {
  const [selectedOption, setSelectedOption] = useState(
    product.defaultOption || product.supportedOptions?.[0] || 'piece'
  );
  const [quantityInput, setQuantityInput] = useState(
    String(product.defaultQty || 1)
  );
  const [imgError, setImgError] = useState(false);

  const parsedQty = parseInt(quantityInput, 10);
  const isValidQty = !Number.isNaN(parsedQty) && parsedQty >= 1;
  const safeQty = isValidQty ? parsedQty : 1;

  const unitPrice = product.pricing?.[selectedOption] ?? null;
  const showPrice = !product.hidePrice && typeof unitPrice === 'number';
  const totalPrice = showPrice ? unitPrice * safeQty : null;

  const whatsappUrl = buildWhatsAppUrl(
    buildProductEnquiryMessage({
      product,
      option: selectedOption,
      quantity: safeQty,
    })
  );

  const handleQtyTextChange = (e) => {
    const raw = e.target.value.replace(/[^0-9]/g, '');
    setQuantityInput(raw);
  };

  const handleQtyBlur = () => {
    if (!isValidQty) {
      setQuantityInput('1');
    } else {
      setQuantityInput(String(safeQty));
    }
  };

  const adjustQty = (delta) => {
    const next = Math.max(1, safeQty + delta);
    setQuantityInput(String(next));
  };

  const hasMultipleOptions = (product.supportedOptions?.length || 0) > 1;
  const showPlaceholder = !product.image || imgError;

  return (
    <article
      className={`overflow-hidden rounded-[2.25rem] border border-line bg-white shadow-card hover:shadow-lift transition-shadow duration-200 ${
        horizontal ? 'grid grid-cols-1 lg:grid-cols-12 items-stretch' : 'flex flex-col'
      }`}
    >
      {/* Smooth Curved Photo on Cream/White Frame */}
      <div
        className={`relative aspect-[5/4] bg-surface overflow-hidden rounded-[1.6rem] m-3 ${
          horizontal ? 'lg:col-span-6 lg:aspect-auto lg:min-h-[340px] lg:mr-0' : 'mb-0'
        }`}
      >
        {showPlaceholder ? (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-surface">
            <span className="font-serif text-xl font-bold text-ink">
              {product.name}
            </span>
            <span className="mt-1 text-base text-ink-soft">
              Photo coming soon
            </span>
          </div>
        ) : (
          <picture className="block w-full h-full">
            {product.webpImage && (
              <source
                srcSet={
                  product.webpSmallImage
                    ? `${product.webpSmallImage} ${product.isBulkSpecial ? '440w' : '400w'}, ${product.webpImage} ${product.isBulkSpecial ? '720w' : '640w'}`
                    : product.webpImage
                }
                sizes="(max-width: 767px) 92vw, 540px"
                type="image/webp"
              />
            )}
            <img
              src={product.image}
              alt={product.name}
              width={product.isBulkSpecial ? 720 : 640}
              height={product.isBulkSpecial ? 540 : 640}
              loading="lazy"
              decoding="async"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover"
            />
          </picture>
        )}

        {product.id === 'gulab-jamun' && (
          <span className="absolute top-3.5 left-3.5 px-3.5 py-1 rounded-full bg-gold-soft text-gold border border-gold/25 text-xs sm:text-sm font-semibold shadow-sm">
            Bestseller
          </span>
        )}
      </div>

      {/* Text & Controls Space: Deep Maroon with Warm Creamish Accents */}
      <div
        className={`rounded-[1.6rem] m-3 p-5 sm:p-6 bg-gradient-to-br from-[#752020] via-brand to-[#551515] text-ivory ring-1 ring-inset ring-gold/25 flex flex-col gap-4 ${
          horizontal ? 'lg:col-span-6 lg:p-8 justify-center' : 'flex-1'
        }`}
      >
        <div>
          <div className="flex items-start justify-between gap-3">
            <h3 className="font-serif text-xl sm:text-2xl font-bold text-ivory leading-snug flex items-center gap-2">
              <span
                className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-[3px] border border-[#16a34a] bg-white"
                title="Pure Veg"
                aria-label="Pure Veg"
              >
                <span className="h-2 w-2 rounded-full bg-[#16a34a]" />
              </span>
              <Link to={`/product/${product.slug}`} className="hover:underline">
                {product.name}
              </Link>
            </h3>
            {showPrice && (
              <div className="text-right shrink-0">
                <span className="font-serif text-2xl sm:text-3xl font-bold text-[#fbbf24]">
                  {formatRupees(unitPrice)}
                </span>
                <span className="block text-xs sm:text-sm text-ivory/90 -mt-0.5">
                  per{' '}
                  {selectedOption === 'box'
                    ? product.boxPieces
                      ? `box (${product.boxPieces} pcs)`
                      : 'box'
                    : 'piece'}
                </span>
              </div>
            )}
          </div>
          {!product.hidePrice &&
            typeof product.pricing?.box === 'number' &&
            typeof product.pricing?.piece === 'number' && (
              <p className="mt-1.5 text-sm sm:text-base font-semibold text-[#fbbf24]">
                {product.name} - {formatRupees(product.pricing.box)} / box ({product.boxPieces} pcs) OR{' '}
                {formatRupees(product.pricing.piece)} / piece
              </p>
            )}
          <p className="text-sm sm:text-base text-ivory/90 mt-1.5 leading-relaxed">
            {product.description}
          </p>
          {product.boxPieces && (
            <div className="mt-2.5">
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-ivory text-brand border border-gold/40 text-xs font-semibold">
                {product.boxPieces} pieces per box
              </span>
            </div>
          )}
        </div>

        {/* Piece / Box Toggle (Cream pill bar + Saffron Gold active) */}
        {hasMultipleOptions && (
          <div
            className="grid grid-cols-2 gap-1.5 p-1 rounded-full bg-ivory border border-gold/30"
            role="group"
            aria-label={`Choose pack type for ${product.name}`}
          >
            {product.supportedOptions.map((opt) => {
              const active = selectedOption === opt;
              const price = product.pricing?.[opt];
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setSelectedOption(opt)}
                  aria-pressed={active}
                  className={`min-h-[44px] px-2 sm:px-3 py-1.5 rounded-full text-sm sm:text-base font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-gold text-white font-semibold shadow-xs'
                      : 'bg-transparent text-brand hover:bg-gold-soft'
                  }`}
                >
                  {opt === 'box' ? `Box • ${formatRupees(price)}` : `Piece • ${formatRupees(price)}`}
                </button>
              );
            })}
          </div>
        )}

        {/* Quick Quantities for Bulk / Function Specials */}
        {product.quickQuantities && product.quickQuantities.length > 0 && (
          <div className="space-y-2">
            <span className="block text-sm sm:text-base font-medium text-ivory/90">
              Quick select pieces:
            </span>
            <div className="grid grid-cols-3 gap-2">
              {product.quickQuantities.map((qty) => {
                const isSelected = safeQty === qty;
                return (
                  <button
                    key={qty}
                    type="button"
                    onClick={() => setQuantityInput(String(qty))}
                    className={`min-h-[44px] px-3 rounded-full text-sm sm:text-base font-medium border transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-gold text-white border-gold font-semibold'
                        : 'bg-ivory text-brand border-gold/30 hover:bg-gold-soft'
                    }`}
                  >
                    {qty === 200 ? '200+' : qty}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Quantity + Price + WhatsApp Green Enquire CTA */}
        <div
          className={`pt-4 border-t border-white/20 space-y-3.5 ${
            horizontal ? '' : 'mt-auto'
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <label
              htmlFor={`qty-${product.id}`}
              className="text-sm sm:text-base font-medium text-ivory"
            >
              Quantity
            </label>

            <div className="inline-flex items-center rounded-full border border-gold/30 bg-ivory overflow-hidden">
              <button
                type="button"
                onClick={() => adjustQty(-1)}
                aria-label={`Decrease ${product.name} quantity`}
                className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-l-full text-brand hover:bg-gold-soft active:bg-surface transition-colors cursor-pointer"
              >
                <Minus className="w-4 h-4" aria-hidden="true" />
              </button>

              <input
                id={`qty-${product.id}`}
                type="number"
                inputMode="numeric"
                min="1"
                step="1"
                value={quantityInput}
                onChange={handleQtyTextChange}
                onBlur={handleQtyBlur}
                aria-label={`${product.name} quantity`}
                className="w-14 min-h-[44px] text-center text-base sm:text-lg font-semibold text-ink bg-ivory border-x border-line"
              />

              <button
                type="button"
                onClick={() => adjustQty(1)}
                aria-label={`Increase ${product.name} quantity`}
                className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-r-full text-brand hover:bg-gold-soft active:bg-surface transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {!isValidQty && (
            <p className="text-sm font-medium text-[#fbbf24]" role="alert">
              Please enter a whole number of 1 or more.
            </p>
          )}

          {showPrice && (
            <div className="flex items-center justify-between px-4 py-2.5 rounded-full bg-ivory border border-gold/30">
              <span className="text-sm sm:text-base font-medium text-ink">
                Estimated price
              </span>
              <span className="font-serif text-xl sm:text-2xl font-bold text-brand">
                {formatRupees(totalPrice)}
              </span>
            </div>
          )}

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full min-h-[50px] px-5 py-2.5 inline-flex items-center justify-center gap-2 rounded-full bg-whatsapp hover:bg-whatsapp-dark text-white text-base font-semibold shadow-whatsapp ring-1 ring-white/30 transition-colors whitespace-nowrap"
          >
            <WhatsAppIcon className="w-5 h-5 shrink-0" />
            <span>Enquire on WhatsApp</span>
          </a>
        </div>
      </div>
    </article>
  );
}
