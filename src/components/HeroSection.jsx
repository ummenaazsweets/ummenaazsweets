import { Link } from 'react-router-dom';
import { ArrowRight, Clock, MapPin, Phone } from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/business';
import {
  buildGeneralEnquiryMessage,
  buildLocationEnquiryMessage,
  buildWhatsAppUrl,
} from '../utils/whatsappBuilder';
import LogoMark from './LogoMark';
import WhatsAppIcon from './WhatsAppIcon';

export default function HeroSection() {
  const whatsappUrl = buildWhatsAppUrl(buildGeneralEnquiryMessage());
  const locationWaUrl = buildWhatsAppUrl(buildLocationEnquiryMessage());

  return (
    <section id="top" className="bg-ivory pt-3 pb-6 sm:pt-6 sm:pb-10">
      <div className="max-w-6xl mx-auto px-3 sm:px-6">
        <div className="rounded-[2rem] sm:rounded-[2.75rem] bg-gradient-to-br from-[#752020] via-brand to-[#551515] text-ivory border border-brand-dark ring-1 ring-inset ring-gold/25 shadow-lift px-5 py-7 sm:px-10 sm:py-12 lg:px-12 lg:py-14 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-10 items-center">
          {/* ───────── Text ───────── */}
          <div className="lg:col-span-7 space-y-4 sm:space-y-5">
            <div className="inline-flex w-fit max-w-full items-center gap-2 px-3 py-1 rounded-full bg-gold-soft text-[#92400e] text-[11px] sm:text-xs font-semibold uppercase tracking-[0.08em] sm:tracking-[0.12em]">
              <span className="w-2 h-2 rounded-full bg-gold shrink-0" aria-hidden="true" />
              <span>Bestseller • Freshly prepared daily in Kalaburagi</span>
            </div>

            <div className="flex items-start sm:items-center gap-3 sm:gap-4">
              <LogoMark className="h-10 sm:h-14 w-auto shrink-0 mt-1 sm:mt-0" framed />
              <h1 className="font-serif text-2xl sm:text-4xl lg:text-[2.65rem] font-bold text-[#fbbf24] leading-[1.15]">
                Gulab Jamun, Made Fresh Daily in Kalaburagi
              </h1>
            </div>

            <p className="text-base sm:text-xl text-ivory/90 leading-relaxed max-w-xl">
              Every happy moment deserves something sweet. Freshly prepared daily in Kalaburagi with pure khowa.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-1">
              <Link
                to="/menu"
                className="min-h-[50px] sm:min-h-[52px] px-6 sm:px-7 py-3 inline-flex items-center justify-center gap-2 rounded-full bg-gold hover:bg-gold-dark text-white text-base font-semibold shadow-card transition-colors"
              >
                <span>Explore our sweets</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </Link>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[50px] sm:min-h-[52px] px-6 sm:px-7 py-3 inline-flex items-center justify-center gap-2.5 rounded-full bg-white hover:bg-[#f2f8f4] border-[1.5px] border-whatsapp text-whatsapp text-base font-semibold transition-colors"
              >
                <WhatsAppIcon className="w-5 h-5 shrink-0" />
                <span>Enquire on WhatsApp</span>
              </a>
            </div>

            <p className="text-sm sm:text-base font-medium text-gold-soft">
              Hagarga Cross, Kalaburagi | Open Today: 10 AM - 10 PM
            </p>

            {/* Quick contact row */}
            <div className="pt-3.5 border-t border-white/15 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm sm:text-base text-ivory">
              <a
                href={BUSINESS_CONFIG.phoneHref}
                className="inline-flex items-center gap-2 min-h-[42px] px-4 py-1.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-ivory font-medium transition-colors"
              >
                <Phone className="w-4 h-4 shrink-0 text-[#fbbf24]" aria-hidden="true" />
                <span>Call us: {BUSINESS_CONFIG.phoneDisplay}</span>
              </a>

              <a
                href={locationWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 min-h-[42px] px-4 py-1.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-ivory font-medium transition-colors shrink-0"
              >
                <MapPin className="w-4 h-4 shrink-0 text-[#fbbf24]" aria-hidden="true" />
                <span>Ask Exact Location</span>
              </a>

              <span className="inline-flex items-center gap-2 min-h-[40px] text-ivory/85">
                <Clock className="w-4 h-4 shrink-0 text-[#fbbf24]" aria-hidden="true" />
                <span>{BUSINESS_CONFIG.openingHours}</span>
              </span>
            </div>
          </div>

          {/* ───────── Seamless Blended Bowl Photo ───────── */}
          <div className="lg:col-span-5 flex items-center justify-center">
            <picture className="w-full max-w-[290px] sm:max-w-[360px] lg:max-w-[420px]">
              {BUSINESS_CONFIG.heroWebpImage && (
                <source
                  srcSet={
                    BUSINESS_CONFIG.heroWebpSmallImage
                      ? `${BUSINESS_CONFIG.heroWebpSmallImage} 380w, ${BUSINESS_CONFIG.heroWebpImage} 600w`
                      : BUSINESS_CONFIG.heroWebpImage
                  }
                  sizes="(max-width: 640px) 290px, 420px"
                  type="image/webp"
                />
              )}
              <img
                src={BUSINESS_CONFIG.heroImage}
                alt="Gulab Jamun from Umme Naaz Sweets"
                width="600"
                height="600"
                decoding="async"
                fetchPriority="high"
                className="w-full h-auto object-contain select-none"
              />
            </picture>
          </div>
        </div>
      </div>
    </section>
  );
}
