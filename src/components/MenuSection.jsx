import { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { CATALOGUE_CATEGORIES, PRODUCTS } from '../data/products';
import SweetCard from './SweetCard';

export default function MenuSection() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const { dailySweets, specialSweets } = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const filtered = PRODUCTS.filter((item) => {
      if (!item.isAvailable || item.hideFromMenu) return false;
      const catMatch =
        selectedCategory === 'All' ||
        item.categories.includes(selectedCategory);
      if (!catMatch) return false;

      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.categories.some((c) => c.toLowerCase().includes(q))
      );
    });

    return {
      dailySweets: filtered.filter((item) => !item.isBulkSpecial),
      specialSweets: filtered.filter((item) => item.isBulkSpecial),
    };
  }, [selectedCategory, searchQuery]);

  const hasResults = dailySweets.length > 0 || specialSweets.length > 0;

  return (
    <section id="menu" className="py-12 sm:py-16 bg-ivory">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold">
              Filter &amp; search
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-brand mt-1.5">
              All Sweets at the Counter
            </h2>
            <p className="text-base sm:text-lg text-ink-soft mt-1">
              Choose piece or box, set your quantity, and enquire on WhatsApp.
            </p>
          </div>

          <div className="relative w-full md:w-80">
            <Search
              className="w-5 h-5 text-ink-soft absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search sweets..."
              aria-label="Search sweets"
              className="w-full min-h-[48px] pl-12 pr-12 py-2 rounded-full bg-white border border-line shadow-xs text-base text-ink placeholder:text-ink-soft/70 focus:border-brand"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center absolute right-1 top-1/2 -translate-y-1/2 text-ink-soft hover:text-brand rounded-full cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          className="flex flex-wrap gap-2"
          role="group"
          aria-label="Filter sweets by category"
        >
          {CATALOGUE_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                aria-pressed={active}
                className={`min-h-[44px] px-4 sm:px-5 py-2 rounded-full text-sm sm:text-base font-medium border transition-colors cursor-pointer ${
                  active
                    ? 'bg-brand text-white border-brand font-semibold'
                    : 'bg-white text-ink border-line hover:border-brand/40 hover:bg-gold-soft/50'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {hasResults ? (
          <div className="space-y-6">
            {dailySweets.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {dailySweets.map((product) => (
                  <SweetCard key={product.id} product={product} />
                ))}
              </div>
            )}

            {specialSweets.length > 0 && (
              <div className="space-y-6">
                {specialSweets.map((product) => (
                  <SweetCard key={product.id} product={product} horizontal />
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="bg-surface rounded-[2.25rem] p-10 text-center border border-line shadow-card">
            <p className="text-lg font-medium text-ink">
              No sweets matched your search.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
              }}
              className="mt-4 min-h-[44px] px-6 py-2 rounded-full bg-brand hover:bg-brand-dark text-white text-base font-semibold cursor-pointer transition-colors"
            >
              Show all sweets
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
