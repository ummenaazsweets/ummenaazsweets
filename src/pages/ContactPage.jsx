import { useState } from 'react';
import { Clock, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/business';
import { logEnquiryToServer } from '../services/enquiryApi';
import {
  buildContactEnquiryMessage,
  buildGeneralEnquiryMessage,
  buildLocationEnquiryMessage,
  buildWhatsAppUrl,
} from '../utils/whatsappBuilder';
import WhatsAppIcon from '../components/WhatsAppIcon';

export default function ContactPage() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    subject: 'Sweet Availability & Pricing',
    message: '',
  });
  const [error, setError] = useState('');

  const directWaUrl = buildWhatsAppUrl(buildGeneralEnquiryMessage());
  const locationWaUrl = buildWhatsAppUrl(buildLocationEnquiryMessage());

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.message.trim()) {
      setError('Please enter your name and message before sending on WhatsApp.');
      return;
    }
    setError('');

    const waUrl = buildWhatsAppUrl(buildContactEnquiryMessage(form));
    window.open(waUrl, '_blank', 'noopener,noreferrer');

    await logEnquiryToServer({
      customerName: form.name.trim(),
      customerPhone: form.phone.trim(),
      source: 'contact_form',
      notes: `${form.subject}: ${form.message.trim()}`,
    });
  };

  return (
    <div className="bg-ivory">
      <section className="pt-4 sm:pt-6">
        <div className="max-w-6xl mx-auto px-3 sm:px-6">
          <div className="rounded-[2rem] sm:rounded-[2.5rem] bg-gradient-to-br from-[#752020] via-brand to-[#551515] text-ivory border border-brand-dark ring-1 ring-inset ring-gold/25 px-6 py-8 sm:px-10 sm:py-12">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold-soft">
              Direct Store Enquiries
            </p>
            <h1 className="font-serif text-3xl sm:text-5xl font-bold text-ivory mt-2">
              Contact {BUSINESS_CONFIG.displayName}
            </h1>
            <p className="mt-2.5 text-ivory/85 max-w-2xl text-base sm:text-lg leading-relaxed">
              Reach us directly on WhatsApp or phone for daily sweet availability, function bookings, and pickup or delivery discussions in Kalaburagi.
            </p>
            <p className="mt-2 text-sm sm:text-base font-semibold text-gold-soft">
              Delivery in Kalaburagi | Pickup near Hagarga Cross, Kalaburagi
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-6">
            <div className="rounded-[2rem] bg-white p-6 sm:p-8 border border-line shadow-card space-y-5">
              <h2 className="font-serif text-2xl font-bold text-brand">
                Store &amp; Contact Information
              </h2>

              <div className="space-y-4 text-sm sm:text-base text-ink-soft">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <span className="font-serif text-lg sm:text-xl font-bold text-brand block">
                      {BUSINESS_CONFIG.storeAddress}
                    </span>
                    <span className="block mt-0.5">
                      Message us on WhatsApp for the exact pickup location
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <span className="font-semibold text-ink block">Phone &amp; WhatsApp</span>
                    <a
                      href={BUSINESS_CONFIG.phoneHref}
                      className="font-semibold text-brand hover:underline"
                    >
                      {BUSINESS_CONFIG.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <span className="font-semibold text-ink block">Opening Hours</span>
                    <span>{BUSINESS_CONFIG.openingHours}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <ShieldCheck className="w-5 h-5 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <span className="font-semibold text-ink block">FSSAI Lic No.</span>
                    <span>{BUSINESS_CONFIG.fssaiNumber}</span>
                  </div>
                </div>
              </div>

              <a
                href={directWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[48px] px-6 py-3 inline-flex items-center justify-center gap-2 rounded-full bg-whatsapp hover:bg-whatsapp-dark text-white text-base font-semibold shadow-whatsapp transition-colors"
              >
                <WhatsAppIcon className="w-5 h-5" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>

            <div className="rounded-[2rem] border border-line bg-white p-6 sm:p-8 shadow-card space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-11 h-11 rounded-full bg-gold-soft text-brand flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="font-serif text-xl font-bold text-brand">
                    {BUSINESS_CONFIG.storeAddress}
                  </h2>
                  <p className="text-sm sm:text-base text-ink-soft mt-1">
                    Message us on WhatsApp for the exact pickup location
                  </p>
                </div>
              </div>

              <a
                href={locationWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[48px] px-6 py-3 inline-flex items-center justify-center gap-2 rounded-full bg-whatsapp hover:bg-whatsapp-dark text-white text-base font-semibold shadow-whatsapp transition-colors"
              >
                <WhatsAppIcon className="w-5 h-5 shrink-0" />
                <span>Ask Exact Location on WhatsApp</span>
              </a>
            </div>
          </div>

          <div className="rounded-[2rem] bg-white p-6 sm:p-8 border border-line shadow-card h-fit">
            <h2 className="font-serif text-2xl font-bold text-brand">
              Send an Enquiry
            </h2>
            <p className="text-sm sm:text-base text-ink-soft mt-1 mb-6">
              Fill out your message and continue directly on WhatsApp.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="c-name" className="block text-sm font-medium text-ink mb-1">
                  Your Name *
                </label>
                <input
                  id="c-name"
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Enter your name"
                  className="w-full min-h-[46px] px-4 rounded-2xl border border-line bg-ivory text-ink focus:border-brand"
                />
              </div>

              <div>
                <label htmlFor="c-phone" className="block text-sm font-medium text-ink mb-1">
                  Phone Number (optional)
                </label>
                <input
                  id="c-phone"
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="+91 ..."
                  className="w-full min-h-[46px] px-4 rounded-2xl border border-line bg-ivory text-ink focus:border-brand"
                />
              </div>

              <div>
                <label htmlFor="c-subject" className="block text-sm font-medium text-ink mb-1">
                  Enquiry Topic
                </label>
                <select
                  id="c-subject"
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  className="w-full min-h-[46px] px-4 rounded-2xl border border-line bg-ivory text-ink focus:border-brand"
                >
                  <option>Sweet Availability &amp; Pricing</option>
                  <option>Function / Wedding Order</option>
                  <option>Gift Boxes &amp; Assorted Packs</option>
                  <option>Pickup / Delivery Timing</option>
                </select>
              </div>

              <div>
                <label htmlFor="c-msg" className="block text-sm font-medium text-ink mb-1">
                  Message *
                </label>
                <textarea
                  id="c-msg"
                  rows={4}
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell us what sweets or quantities you are looking for..."
                  className="w-full p-4 rounded-2xl border border-line bg-ivory text-ink focus:border-brand"
                />
              </div>

              {error && (
                <p role="alert" className="text-sm font-medium text-brand">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="w-full min-h-[50px] px-6 py-3 inline-flex items-center justify-center gap-2 rounded-full bg-whatsapp hover:bg-whatsapp-dark text-white text-base font-semibold shadow-whatsapp transition-colors cursor-pointer"
              >
                <WhatsAppIcon className="w-5 h-5" />
                <span>Send Enquiry on WhatsApp</span>
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
