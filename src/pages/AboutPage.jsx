import { Link } from 'react-router-dom';
import {
  Building2,
  Clock,
  MapPin,
  Package,
  ShieldCheck,
  Sparkles,
  Store,
} from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/business';
import {
  buildGeneralEnquiryMessage,
  buildLocationEnquiryMessage,
  buildWhatsAppUrl,
} from '../utils/whatsappBuilder';
import LogoMark from '../components/LogoMark';
import WhatsAppIcon from '../components/WhatsAppIcon';

export default function AboutPage() {
  const generalWaUrl = buildWhatsAppUrl(buildGeneralEnquiryMessage());
  const locationWaUrl = buildWhatsAppUrl(buildLocationEnquiryMessage());

  const highlights = [
    {
      icon: Sparkles,
      title: 'Authentic Local Taste',
      description: 'Traditional Indian sweet recipes prepared fresh daily with pure khowa in Kalaburagi.',
    },
    {
      icon: Package,
      title: 'Daily & Function Orders',
      description:
        'Available by single piece, packed box, or bulk quantities for weddings and family gatherings.',
    },
    {
      icon: ShieldCheck,
      title: 'Pure Veg • FSSAI Registered',
      description: `Umme Naaz Sweets is a brand of ${BUSINESS_CONFIG.manufacturer} (FSSAI Lic No: ${BUSINESS_CONFIG.fssaiNumber}).`,
    },
  ];

  return (
    <div className="bg-ivory">
      <section className="pt-4 sm:pt-6">
        <div className="max-w-6xl mx-auto px-3 sm:px-6">
          <div className="rounded-[2rem] sm:rounded-[2.5rem] bg-gradient-to-br from-[#752020] via-brand to-[#551515] text-ivory border border-brand-dark ring-1 ring-inset ring-gold/25 px-6 py-8 sm:px-10 sm:py-12 flex flex-col md:flex-row items-start md:items-center gap-6">
            <LogoMark className="h-14 sm:h-16 w-auto shrink-0" framed />
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold-soft">
                Umme Naaz Sweets is a brand of {BUSINESS_CONFIG.manufacturer}
              </p>
              <h1 className="font-serif text-3xl sm:text-5xl font-bold text-ivory mt-2">
                About {BUSINESS_CONFIG.displayName}
              </h1>
              <p className="mt-2.5 text-ivory/90 max-w-2xl text-base sm:text-lg leading-relaxed">
                Umme Naaz Sweets is a brand of Naaz Confectionery, Kalaburagi. Made fresh daily in our Kalaburagi kitchen using traditional family recipes and pure khowa. Our Gulab Jamun is our most loved sweet.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10">
          {/* Why customers trust us */}
          <div className="rounded-[2rem] bg-white p-6 sm:p-8 border border-gold/35 shadow-card">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold">
              Pure Veg • FSSAI Registered
            </p>
            <p className="font-serif text-xl sm:text-2xl font-bold text-brand mt-1">
              Why customers trust us: FSSAI Lic No: {BUSINESS_CONFIG.fssaiNumber}, Fresh Daily
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {highlights.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-[2rem] bg-white p-6 sm:p-7 border border-line shadow-card"
                >
                  <div className="w-12 h-12 rounded-2xl bg-gold-soft text-brand flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-gold" aria-hidden="true" />
                  </div>
                  <h2 className="font-serif text-xl font-bold text-brand">
                    {item.title}
                  </h2>
                  <p className="text-sm sm:text-base text-ink-soft mt-2 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-[2rem] bg-white p-6 sm:p-8 border border-line shadow-card space-y-3">
              <div className="w-11 h-11 rounded-2xl bg-surface text-brand flex items-center justify-center">
                <Store className="w-5 h-5" aria-hidden="true" />
              </div>
              <h2 className="font-serif text-2xl font-bold text-brand">
                Our Store Identity
              </h2>
              <p className="text-sm sm:text-base text-ink-soft leading-relaxed">
                <strong>Store Name:</strong> {BUSINESS_CONFIG.businessName} (a brand of {BUSINESS_CONFIG.manufacturer})
              </p>
              <p className="text-sm sm:text-base text-ink-soft leading-relaxed flex items-start gap-2">
                <MapPin className="w-4 h-4 text-gold shrink-0 mt-1" aria-hidden="true" />
                <span>{BUSINESS_CONFIG.storeAddress}</span>
              </p>
              <p className="text-sm sm:text-base text-ink-soft leading-relaxed flex items-start gap-2">
                <Clock className="w-4 h-4 text-gold shrink-0 mt-1" aria-hidden="true" />
                <span>
                  <strong>Timings:</strong> {BUSINESS_CONFIG.openingHours}
                </span>
              </p>
              <p className="text-sm sm:text-base text-ink-soft">
                <strong>Phone &amp; WhatsApp:</strong>{' '}
                <a href={BUSINESS_CONFIG.phoneHref} className="text-brand font-semibold hover:underline">
                  {BUSINESS_CONFIG.phoneDisplay}
                </a>
              </p>
            </div>

            <div className="rounded-[2rem] bg-white p-6 sm:p-8 border border-line shadow-card space-y-3">
              <div className="w-11 h-11 rounded-2xl bg-surface text-brand flex items-center justify-center">
                <Building2 className="w-5 h-5" aria-hidden="true" />
              </div>
              <h2 className="font-serif text-2xl font-bold text-brand">
                Manufacturing &amp; Registration
              </h2>
              <p className="text-sm sm:text-base text-ink-soft leading-relaxed">
                <strong>Brand Parent:</strong> Umme Naaz Sweets is a brand of {BUSINESS_CONFIG.manufacturer}
              </p>
              <p className="text-sm sm:text-base text-ink-soft leading-relaxed">
                <strong>Prepared In:</strong> {BUSINESS_CONFIG.manufacturerAddress}
              </p>
              <p className="text-sm sm:text-base text-ink-soft">
                <strong>FSSAI Lic No:</strong> {BUSINESS_CONFIG.fssaiNumber}
              </p>
            </div>
          </div>

          {/* Pickup Location Card */}
          <div className="rounded-[2rem] border border-line bg-white p-6 sm:p-8 shadow-card flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-gold">
                <MapPin className="w-4 h-4" aria-hidden="true" />
                <span>Pickup Location</span>
              </div>
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-brand">
                {BUSINESS_CONFIG.storeAddress}
              </h2>
              <p className="text-sm sm:text-base text-ink-soft">
                Message us on WhatsApp for the exact pickup location
              </p>
            </div>
            <a
              href={locationWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-fit min-h-[46px] px-6 py-2.5 inline-flex items-center gap-2 rounded-full bg-whatsapp hover:bg-whatsapp-dark text-white text-sm sm:text-base font-semibold shadow-whatsapp transition-colors shrink-0"
            >
              <WhatsAppIcon className="w-4 h-4 shrink-0" />
              <span>Ask Exact Location on WhatsApp</span>
            </a>
          </div>

          <div className="rounded-[2rem] bg-surface border border-line p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="font-serif text-2xl font-bold text-brand">
                Ready to place an enquiry?
              </h2>
              <p className="text-sm sm:text-base text-ink-soft mt-1">
                Browse our sweets menu or message us directly on WhatsApp.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/menu"
                className="min-h-[46px] px-6 py-2.5 inline-flex items-center justify-center rounded-full bg-brand hover:bg-brand-dark text-white text-sm sm:text-base font-semibold transition-colors"
              >
                Explore Menu
              </Link>
              <a
                href={generalWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[46px] px-6 py-2.5 inline-flex items-center justify-center gap-2 rounded-full bg-whatsapp hover:bg-whatsapp-dark text-white text-sm sm:text-base font-semibold transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>Message on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
