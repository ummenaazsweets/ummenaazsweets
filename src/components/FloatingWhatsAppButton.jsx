import { buildGeneralEnquiryMessage, buildWhatsAppUrl } from '../utils/whatsappBuilder';
import WhatsAppIcon from './WhatsAppIcon';

export default function FloatingWhatsAppButton() {
  const url = buildWhatsAppUrl(buildGeneralEnquiryMessage());

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp with Umme Naaz Sweets"
      className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 z-50 min-h-[48px] pl-2.5 pr-4 py-2 inline-flex items-center justify-center gap-2 rounded-full bg-whatsapp hover:bg-whatsapp-dark text-white text-sm sm:text-base font-semibold shadow-whatsapp ring-2 ring-white transition-colors"
    >
      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20 text-white">
        <WhatsAppIcon className="w-4 h-4 shrink-0" />
      </span>
      <span>Chat on WhatsApp</span>
    </a>
  );
}
