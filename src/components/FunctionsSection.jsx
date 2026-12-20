import { useState } from 'react';
import { Check } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import {
  buildFunctionEnquiryMessage,
  buildWhatsAppUrl,
  formatRupees,
} from '../utils/whatsappBuilder';
import WhatsAppIcon from './WhatsAppIcon';

const PRESET_COUNTS = [100, 250, 500, 1000];
const MIN_PIECES = 50;
const MAX_PIECES = 1000;
const BASE_PIECE_PRICE =
  PRODUCTS.find((p) => p.id === 'gulab-jamun')?.pricing?.piece ?? 5;

const FUNCTION_SWEETS = [
  {
    id: 'special-gulab-jamun',
    label: 'Special Gulab Jamun',
    badgeText: 'Special Gulab Jamun • Pure Khava',
    detail: 'Made with pure khava',
    heading: 'Special Gulab Jamun for your celebration',
    description:
      'Prepared specially for weddings, family gatherings, and dawat. Pick how many pieces you need and enquire directly on WhatsApp.',
    image: '/images/special-gulab-jamun.jpg',
    webpImage: '/images/special-gulab-jamun.webp',
    webpSmallImage: '/images/special-gulab-jamun-sm.webp',
    alt: 'Large pure-khava Special Gulab Jamun for functions and weddings',
    highlights: [
      'Made with pure khava for rich festive taste',
      'Flexible bulk counts from 50 to 1,000+ pieces',
      'Confirm pricing & preparation timing on WhatsApp',
    ],
  },
  {
    id: 'special-balushahi',
    label: 'Special Balushahi',
    badgeText: 'Special Balushahi • Rich Golden Syrup',
    detail: 'Drenched in golden cardamom syrup',
    heading: 'Juicy Syrup Balushahi for your celebration',
    description:
      'Flaky golden-brown Balushahi glazed thoroughly in rich sugar syrup all over for weddings, dawat, and festive platters.',
    image: '/images/special-balushahi.jpg',
    webpImage: '/images/special-balushahi.webp',
    webpSmallImage: '/images/special-balushahi-sm.webp',
    alt: 'Juicy syrup-drenched Special Balushahi for functions and weddings',
    highlights: [
      'Flaky golden rings soaked in rich cardamom syrup',
      'Flexible bulk counts from 50 to 1,000+ pieces',
      'Confirm pricing & preparation timing on WhatsApp',
    ],
  },
];

function FunctionSweetCard({ sweet }) {
  const [pieceCount, setPieceCount] = useState(200);
  const estimatedPrice = pieceCount * BASE_PIECE_PRICE;

  const whatsappUrl = buildWhatsAppUrl(
    buildFunctionEnquiryMessage({
      quantity: pieceCount,
      sweetName: sweet.label,
      sweetDetail: sweet.detail,
      estimatedPrice,
    })
  );

  // Paints the filled part of the slider track
  const fillPercent = ((pieceCount - MIN_PIECES) / (MAX_PIECES - MIN_PIECES)) * 100;
  const sliderId = `function-pieces-slider-${sweet.id}`;

  return (
    <div className="rounded-[2.25rem] sm:rounded-[2.75rem] overflow-hidden border border-line shadow-lift grid grid-cols-1 lg:grid-cols-12 bg-white">
      {/* Left: Deep Maroon Panel + Photo */}
      <div className="lg:col-span-6 bg-gradient-to-br from-[#752020] via-brand to-[#551515] text-ivory p-5 sm:p-10 flex flex-col justify-between gap-6 border-b lg:border-b-0 lg:border-r border-brand-dark">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold-soft">
            Functions &amp; Weddings
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-ivory mt-2 leading-tight">
            {sweet.heading}
          </h2>
          <p className="text-base sm:text-lg text-ivory/85 mt-3 leading-relaxed">
            {sweet.description}
          </p>
        </div>

        <div className="overflow-hidden rounded-[1.75rem] aspect-[4/3] bg-ivory border border-white/15">
          <picture className="block w-full h-full">
            <source
              srcSet={`${sweet.webpSmallImage} 440w, ${sweet.webpImage} 720w`}
              sizes="(max-width: 1023px) 92vw, 520px"
              type="image/webp"
            />
            <img
              src={sweet.image}
              alt={sweet.alt}
              width="720"
              height="540"
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover"
            />
          </picture>
        </div>

        <ul className="space-y-2.5 pt-4 border-t border-white/15">
          {sweet.highlights.map((item) => (
            <li key={item} className="flex items-center gap-3 text-sm sm:text-base text-ivory">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gold text-white">
                <Check className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Right: Clean Interactive Quantity Selector */}
      <div className="lg:col-span-6 bg-white p-5 sm:p-10 flex flex-col justify-center gap-6">
        <div>
          <span className="inline-flex rounded-full bg-gold-soft px-3.5 py-1 text-xs sm:text-sm font-semibold text-gold">
            {sweet.badgeText}
          </span>
        </div>

        <div>
          <span className="block text-base font-medium text-ink-soft">
            Select piece count
          </span>
          <p className="font-serif text-3xl min-[360px]:text-4xl sm:text-5xl font-bold text-ink mt-1">
            {pieceCount}{' '}
            <span className="text-2xl sm:text-3xl text-gold">pieces</span>
          </p>
        </div>

        {/* Main Control: Large mobile-friendly preset buttons */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {PRESET_COUNTS.map((count) => {
            const active = pieceCount === count;
            return (
              <button
                key={count}
                type="button"
                onClick={() => setPieceCount(count)}
                aria-pressed={active}
                className={`min-h-[52px] px-4 py-2.5 rounded-2xl text-base sm:text-lg font-bold border transition-colors cursor-pointer ${
                  active
                    ? 'bg-brand text-white border-brand shadow-card'
                    : 'bg-gold-soft/75 text-ink border-gold/35 hover:bg-gold-soft hover:border-brand/50'
                }`}
              >
                {count} pcs
              </button>
            );
          })}
        </div>

        {/* Secondary Control: Slider */}
        <div className="space-y-2">
          <label
            htmlFor={sliderId}
            className="block text-xs font-medium text-ink-soft"
          >
            Or fine-tune quantity (50 to 1,000 pieces)
          </label>
          <input
            id={sliderId}
            type="range"
            min={MIN_PIECES}
            max={MAX_PIECES}
            step="50"
            value={pieceCount}
            onChange={(e) => setPieceCount(Number(e.target.value))}
            aria-label={`Number of ${sweet.label} pieces for function`}
            className="w-full sweet-slider cursor-pointer"
            style={{ '--fill': `${fillPercent}%` }}
          />
          <div className="flex justify-between text-xs font-medium text-ink-soft">
            <span>50 pcs</span>
            <span>500 pcs</span>
            <span>1,000 pcs</span>
          </div>
          <p className="rounded-2xl bg-surface border border-gold/30 px-4 py-2.5 text-sm sm:text-base font-semibold text-brand text-center">
            Approx. {formatRupees(estimatedPrice)} for {pieceCount} pieces | Final price on WhatsApp
          </p>
        </div>

        <div className="space-y-2.5 pt-1">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full min-h-[52px] px-6 py-3 inline-flex items-center justify-center gap-2.5 rounded-full bg-whatsapp hover:bg-whatsapp-dark text-white text-base sm:text-lg font-semibold shadow-whatsapp transition-colors"
          >
            <WhatsAppIcon className="w-5 h-5 shrink-0" />
            <span>Enquire for my function</span>
          </a>

          <p className="text-xs sm:text-sm text-ink-soft text-center font-medium">
            Order 1 day before for 500+ pcs | Same-day available up to 200 pcs | Delivery in Kalaburagi | Pickup near Hagarga Cross, Kalaburagi (Exact location on WhatsApp)
          </p>
        </div>
      </div>
    </div>
  );
}

export default function FunctionsSection() {
  return (
    <section id="functions" className="py-12 sm:py-16 bg-ivory">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
        {FUNCTION_SWEETS.map((sweet) => (
          <FunctionSweetCard key={sweet.id} sweet={sweet} />
        ))}
      </div>
    </section>
  );
}
