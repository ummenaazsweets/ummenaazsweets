import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <section className="py-16 sm:py-24 bg-ivory">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
        <div className="rounded-[2.25rem] bg-white border border-line shadow-card p-8 sm:p-12 space-y-5">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            404 — Page Not Found
          </p>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-brand">
            Page Not Found
          </h1>
          <p className="text-base sm:text-lg text-ink-soft">
            The page you requested could not be found. Browse our sweets menu or return to the homepage.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link
              to="/"
              className="min-h-[46px] px-6 py-2.5 inline-flex items-center gap-2 rounded-full bg-brand hover:bg-brand-dark text-white text-sm sm:text-base font-semibold transition-colors"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back to Home</span>
            </Link>
            <Link
              to="/menu"
              className="min-h-[46px] px-6 py-2.5 inline-flex items-center rounded-full bg-surface hover:bg-gold-soft text-brand border border-line text-sm sm:text-base font-semibold transition-colors"
            >
              View Menu
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
