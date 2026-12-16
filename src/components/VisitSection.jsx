import { Building2, Clock, ExternalLink, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/business';

const ICON_TILE =
  'w-12 h-12 rounded-full bg-gold-soft border border-gold/20 text-brand flex items-center justify-center shrink-0';

export default function VisitSection() {
  return (
    <section id="visit" className="py-12 sm:py-16 bg-ivory">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
        <div className="rounded-[2.25rem] sm:rounded-[2.75rem] bg-white border border-line shadow-card overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-7 p-5 sm:p-10 space-y-6">
            <div className="flex items-start gap-4">
              <div className={ICON_TILE}>
                <MapPin className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <h2 className="font-serif text-xl font-bold text-brand">
                  Shop Address
                </h2>
                <p className="text-base sm:text-lg text-ink-soft mt-1 leading-relaxed">
                  {BUSINESS_CONFIG.storeAddress}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className={ICON_TILE}>
                <Phone className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <h2 className="font-serif text-xl font-bold text-brand">
                  Phone
                </h2>
                <a
                  href={BUSINESS_CONFIG.phoneHref}
                  className="inline-flex items-center min-h-[42px] text-base sm:text-lg font-semibold text-brand hover:text-brand-dark transition-colors"
                >
                  {BUSINESS_CONFIG.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className={ICON_TILE}>
                <Clock className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <h2 className="font-serif text-xl font-bold text-brand">
                  Opening Hours
                </h2>
                <p className="text-base sm:text-lg text-ink-soft mt-1">
                  {BUSINESS_CONFIG.openingHours}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 pt-3 border-t border-line">
              <div className={ICON_TILE}>
                <Building2 className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <h2 className="font-serif text-xl font-bold text-brand">
                  Manufacturer &amp; Registration
                </h2>
                <p className="text-base text-ink-soft mt-1">
                  {BUSINESS_CONFIG.manufacturer}, {BUSINESS_CONFIG.manufacturerAddress}
                </p>
                <p className="inline-flex items-center gap-1.5 text-sm font-medium text-ink mt-1">
                  <ShieldCheck className="w-4 h-4 text-gold" aria-hidden="true" />
                  <span>FSSAI Licence No.: {BUSINESS_CONFIG.fssaiNumber}</span>
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 bg-gradient-to-br from-[#752020] via-brand to-[#551515] text-ivory p-6 sm:p-10 border-t lg:border-t-0 lg:border-l border-brand-dark flex flex-col justify-center gap-4">
            <div>
              <p className="font-serif text-2xl font-bold text-ivory">
                Find us on Google Maps
              </p>
              <p className="text-base text-ivory/80 mt-1">
                Tap below for directions to Noorani Mohalla.
              </p>
            </div>

            <a
              href={BUSINESS_CONFIG.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full min-h-[50px] px-6 py-3 inline-flex items-center justify-center gap-2 rounded-full bg-gold hover:bg-gold-dark text-white text-base sm:text-lg font-semibold shadow-card transition-colors"
            >
              <MapPin className="w-5 h-5 text-white shrink-0" aria-hidden="true" />
              <span>Get directions</span>
            </a>

            <a
              href={BUSINESS_CONFIG.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full min-h-[50px] px-6 py-3 inline-flex items-center justify-center gap-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/25 text-ivory text-base font-medium transition-colors"
            >
              <span>Open in Google Maps</span>
              <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
