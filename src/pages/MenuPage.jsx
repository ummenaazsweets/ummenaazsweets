import MenuSection from '../components/MenuSection';
import HowToOrderSection from '../components/HowToOrderSection';

export default function MenuPage() {
  return (
    <>
      <section className="bg-ivory pt-4 sm:pt-6">
        <div className="max-w-6xl mx-auto px-3 sm:px-6">
          <div className="rounded-[2rem] sm:rounded-[2.5rem] bg-surface border border-line px-6 py-8 sm:px-10 sm:py-12 text-ink">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold">
              The mithai counter
            </p>
            <h1 className="font-serif text-3xl sm:text-5xl font-bold text-brand mt-2">
              Our Sweets Menu
            </h1>
            <p className="text-base sm:text-lg text-ink-soft mt-2.5 max-w-2xl">
              Browse daily favourites and wedding specials, pick single pieces or packed boxes, and enquire directly on WhatsApp.
            </p>
          </div>
        </div>
      </section>

      <MenuSection />
      <HowToOrderSection />
    </>
  );
}
