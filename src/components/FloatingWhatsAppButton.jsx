import { Phone } from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/business';
import { buildGeneralEnquiryMessage, buildWhatsAppUrl } from '../utils/whatsappBuilder';
import WhatsAppIcon from './WhatsAppIcon';

export default function FloatingWhatsAppButton() {
  const url = buildWhatsAppUrl(buildGeneralEnquiryMessage());

  return (
    <>
      {/* Mobile Sticky Bottom Bar: [Call Now] [WhatsApp Order] */}
      <div
        className="md:hidden fixed bottom-0 inset-x-0 z-50 bg-ivory/95 backdrop-blur-sm border-t border-line px-3 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] shadow-[0_-6px_20px_rgba(45,14,14,0.08)]"
        role="region"
        aria-label="Quick contact actions"
      >
        <div className="grid grid-cols-2 gap-2.5 max-w-md mx-auto">
          <a
            href={BUSINESS_CONFIG.phoneHref}
            className="min-h-[46px] px-3 py-2 inline-flex items-center justify-center gap-2 rounded-full bg-brand hover:bg-brand-dark text-white text-sm font-semibold shadow-card transition-colors"
          >
            <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Call Now</span>
          </a>
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[46px] px-3 py-2 inline-flex items-center justify-center gap-2 rounded-full bg-whatsapp hover:bg-whatsapp-dark text-white text-sm font-semibold shadow-whatsapp transition-colors"
          >
            <WhatsAppIcon className="w-4 h-4 shrink-0" />
            <span>WhatsApp Order</span>
          </a>
        </div>
      </div>

      {/* Desktop Floating WhatsApp Button (never covers mobile price text) */}
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp with Umme Naaz Sweets"
        className="hidden md:inline-flex fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 z-50 min-h-[48px] pl-2.5 pr-4 py-2 items-center justify-center gap-2 rounded-full bg-whatsapp hover:bg-whatsapp-dark text-white text-sm sm:text-base font-semibold shadow-whatsapp ring-2 ring-white transition-colors"
      >
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20 text-white">
          <WhatsAppIcon className="w-4 h-4 shrink-0" />
        </span>
        <span>Chat on WhatsApp</span>
      </a>
    </>
  );
}
