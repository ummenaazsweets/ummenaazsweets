import { Link, NavLink } from 'react-router-dom';
import { MapPin } from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/business';
import { buildLocationEnquiryMessage, buildWhatsAppUrl } from '../utils/whatsappBuilder';
import LogoMark from './LogoMark';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Menu', to: '/menu' },
  { label: 'Gift Boxes', to: '/gift-boxes' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export default function Header() {
  return (
    <header className="relative md:sticky md:top-0 z-40 bg-ivory text-ink border-b border-line">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="min-h-[60px] sm:min-h-[68px] py-2 flex items-center justify-between gap-3">
          <Link
            to="/"
            className="flex items-center gap-2.5 sm:gap-3 min-h-[42px] rounded-full"
          >
            <LogoMark className="h-8 sm:h-9 w-auto" framed />
            <div className="leading-tight hidden sm:block">
              <span className="block font-serif text-lg font-bold text-brand">
                {BUSINESS_CONFIG.displayName}
              </span>
              <span className="block text-[11px] tracking-[0.18em] uppercase text-ink-soft font-medium">
                Kalaburagi
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-1"
          >
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `min-h-[40px] px-4 py-1.5 rounded-full inline-flex items-center justify-center text-sm sm:text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-brand text-white font-semibold'
                      : 'text-ink hover:text-brand hover:bg-surface'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <a
            href={buildWhatsAppUrl(buildLocationEnquiryMessage())}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[40px] px-4 sm:px-5 inline-flex items-center justify-center gap-1.5 sm:gap-2 rounded-full bg-white hover:bg-surface text-ink border border-line text-sm font-semibold transition-colors shrink-0"
          >
            <MapPin className="w-4 h-4 text-gold shrink-0" aria-hidden="true" />
            <span>Ask Location</span>
          </a>
        </div>

        {/* Always-Visible Mobile Navigation Row */}
        <nav
          aria-label="Mobile navigation"
          className="md:hidden grid grid-cols-5 gap-1 pb-2.5 pt-2 border-t border-line"
        >
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `min-h-[40px] px-0.5 inline-flex items-center justify-center rounded-full text-[11px] min-[360px]:text-xs sm:text-sm font-medium transition-colors whitespace-nowrap ${
                  isActive
                    ? 'bg-brand text-white font-semibold'
                    : 'bg-surface border border-line text-ink hover:bg-gold-soft hover:text-brand'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
