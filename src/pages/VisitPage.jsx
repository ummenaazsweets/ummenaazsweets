import VisitSection from '../components/VisitSection';
import { BUSINESS_CONFIG } from '../config/business';

export default function VisitPage() {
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
              {BUSINESS_CONFIG.storeAddress} — check our daily opening hours or message us on WhatsApp for the exact pickup location.
            </p>
          </div>
        </div>
      </section>

      <VisitSection />
    </>
  );
}
