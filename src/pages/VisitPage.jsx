import { useState } from 'react';
import { ExternalLink, MapPin } from 'lucide-react';
import VisitSection from '../components/VisitSection';
import { BUSINESS_CONFIG } from '../config/business';

export default function VisitPage() {
  const [showMap, setShowMap] = useState(false);

  return (
    <>
      <section className="bg-ivory pt-4 sm:pt-6">
        <div className="max-w-6xl mx-auto px-3 sm:px-6">
          <div className="rounded-[2rem] sm:rounded-[2.5rem] bg-surface border border-line px-6 py-8 sm:px-10 sm:py-12 text-ink">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold">
              Come say hello
            </p>
            <h1 className="font-serif text-3xl sm:text-5xl font-bold text-brand mt-2">
              Visit {BUSINESS_CONFIG.displayName}
            </h1>
            <p className="text-base sm:text-lg text-ink-soft mt-2.5 max-w-2xl">
              Find our shop address in Noorani Mohalla, Kalaburagi, check opening hours, or call us directly.
            </p>
          </div>
        </div>
      </section>

      <VisitSection />

      <section className="pb-16 bg-ivory">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="rounded-[2.25rem] sm:rounded-[2.5rem] overflow-hidden border border-line shadow-card bg-white min-h-[260px] sm:h-96 flex items-center justify-center">
            {showMap ? (
              <iframe
                title={`${BUSINESS_CONFIG.displayName} Location Map`}
                src="https://www.google.com/maps?q=17.347739,76.857004&z=16&output=embed"
                className="w-full h-80 sm:h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            ) : (
              <div className="p-6 sm:p-10 text-center max-w-md space-y-4">
                <div className="mx-auto w-12 h-12 rounded-full bg-gold-soft text-brand flex items-center justify-center">
                  <MapPin className="w-6 h-6" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="font-serif text-xl sm:text-2xl font-bold text-brand">
                    Interactive Store Map
                  </h2>
                  <p className="text-sm sm:text-base text-ink-soft mt-1">
                    Tap below to load the map preview on this page, or open directions directly in Google Maps.
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => setShowMap(true)}
                    className="min-h-[46px] px-6 py-2.5 rounded-full bg-brand hover:bg-brand-dark text-white text-sm sm:text-base font-semibold transition-colors cursor-pointer"
                  >
                    Load Interactive Map
                  </button>
                  <a
                    href={BUSINESS_CONFIG.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[46px] px-6 py-2.5 inline-flex items-center justify-center gap-2 rounded-full bg-gold hover:bg-gold-dark text-white text-sm sm:text-base font-semibold transition-colors"
                  >
                    <span>Open in Maps</span>
                    <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
