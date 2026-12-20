import { Link } from 'react-router-dom';
import { BUSINESS_CONFIG } from '../config/business';
import LogoMark from './LogoMark';

const LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Menu', to: '/menu' },
  { label: 'Gift Boxes', to: '/gift-boxes' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export default function SiteFooter() {
  return (
    <footer className="rounded-t-[2rem] sm:rounded-t-[2.75rem] bg-gradient-to-br from-[#752020] via-brand to-[#551515] text-ivory border-t border-brand-dark ring-1 ring-inset ring-gold/20 pb-24 md:pb-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="flex flex-wrap items-center gap-4">
            <LogoMark className="h-11 sm:h-12 w-auto" framed />
            <div>
              <p className="font-serif text-xl font-bold text-ivory">
                {BUSINESS_CONFIG.displayName}
              </p>
              <p className="text-sm sm:text-base text-ivory/85 mt-0.5">
                Umme Naaz Sweets is a brand of {BUSINESS_CONFIG.manufacturer} • {BUSINESS_CONFIG.manufacturerAddress}
              </p>
              <p className="text-sm text-gold-soft font-medium mt-1">
                Hagarga Cross, Kalaburagi | {BUSINESS_CONFIG.openingHours} | Call:{' '}
                <a href={BUSINESS_CONFIG.phoneHref} className="underline hover:text-white">
                  {BUSINESS_CONFIG.phoneDisplay}
                </a>
              </p>
            </div>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap gap-2">
            {LINKS.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="min-h-[42px] px-5 inline-flex items-center rounded-full bg-white/10 border border-white/20 text-sm sm:text-base font-medium text-ivory hover:bg-gold hover:border-gold hover:text-white transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="mt-8 pt-6 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-sm text-ivory/80">
          <div className="flex flex-wrap items-center gap-2.5">
            <p className="inline-flex w-fit rounded-full border border-gold/65 bg-gold/15 px-4 py-1.5 text-sm font-semibold text-gold-soft">
              Pure Veg | FSSAI Registered
            </p>
            <p className="inline-flex w-fit rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-sm font-medium text-ivory">
              FSSAI Lic No: {BUSINESS_CONFIG.fssaiNumber}
            </p>
          </div>
          <p>
            © {new Date().getFullYear()} {BUSINESS_CONFIG.displayName}, Kalaburagi
          </p>
        </div>
      </div>
    </footer>
  );
}
