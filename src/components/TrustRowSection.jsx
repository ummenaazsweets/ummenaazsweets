import { Package, ShieldCheck, Star } from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/business';
import WhatsAppIcon from './WhatsAppIcon';

const CARD =
  'flex items-center gap-4 rounded-[1.75rem] sm:rounded-[2rem] bg-white border border-line p-5 sm:p-6 shadow-card';

export default function TrustRowSection() {
  return (
    <section aria-label="Store highlights" className="bg-surface py-10 sm:py-14 border-y border-line text-ink">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-6">
        <div className="rounded-2xl bg-white border border-gold/35 px-4 py-3.5 text-center shadow-xs">
          <p className="text-sm sm:text-base font-semibold text-brand flex flex-wrap items-center justify-center gap-x-2 gap-y-1">
            <span className="inline-flex items-center gap-1">
              <Star className="w-4 h-4 text-gold fill-gold shrink-0" aria-hidden="true" />
              Rated {BUSINESS_CONFIG.googleRating} on Google
            </span>
            <span aria-hidden="true" className="text-gold">|</span>
            <span>FSSAI Lic No: {BUSINESS_CONFIG.fssaiNumber}</span>
            <span aria-hidden="true" className="text-gold">|</span>
            <span>Pure Veg</span>
            <span aria-hidden="true" className="text-gold">|</span>
            <span>Fresh Daily</span>
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className={CARD}>
            <div className="w-12 h-12 rounded-full bg-brand-soft text-brand flex items-center justify-center shrink-0">
              <ShieldCheck className="w-6 h-6" aria-hidden="true" />
            </div>
            <div>
              <p className="font-serif text-lg sm:text-xl font-bold text-brand">
                Pure Veg • FSSAI Registered
              </p>
              <p className="text-sm sm:text-base text-ink-soft">
                FSSAI Lic No: {BUSINESS_CONFIG.fssaiNumber}
              </p>
            </div>
          </div>

          <div className={CARD}>
            <div className="w-12 h-12 rounded-full bg-gold-soft text-gold flex items-center justify-center shrink-0">
              <Package className="w-6 h-6" aria-hidden="true" />
            </div>
            <div>
              <p className="font-serif text-lg sm:text-xl font-bold text-brand">
                Pieces or boxes
              </p>
              <p className="text-sm sm:text-base text-ink-soft">
                Buy single pieces or packed boxes
              </p>
            </div>
          </div>

          <div className={CARD}>
            <div className="w-12 h-12 rounded-full bg-whatsapp text-white flex items-center justify-center shrink-0">
              <WhatsAppIcon className="w-6 h-6" />
            </div>
            <div>
              <p className="font-serif text-lg sm:text-xl font-bold text-brand">
                Order on WhatsApp
              </p>
              <p className="text-sm sm:text-base text-ink-soft">
                Send your enquiry directly to us
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
