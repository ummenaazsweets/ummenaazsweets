import { useState } from 'react';
import { CalendarHeart, Gift } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { logEnquiryToServer } from '../services/enquiryApi';
import {
  buildBulkEventEnquiryMessage,
  buildWhatsAppUrl,
} from '../utils/whatsappBuilder';
import SweetCard from '../components/SweetCard';
import FunctionsSection from '../components/FunctionsSection';
import WhatsAppIcon from '../components/WhatsAppIcon';

export default function GiftBoxesPage() {
  const giftProducts = PRODUCTS.filter(
    (p) =>
      p.isAvailable &&
      (p.id === 'gulab-jamun' ||
        p.categories.some((c) => c === 'Gift Boxes' || c === 'Function Specials'))
  );

  const [form, setForm] = useState({
    customerName: '',
    customerPhone: '',
    eventType: 'Wedding / Reception',
    eventDate: '',
    sweetChoice: 'Gulab Jamun Gift Box (15 pcs) / Special Gulab Jamun',
    quantity: '100 Pieces',
    fulfilmentPreference: 'pickup',
    notes: '',
  });
  const [error, setError] = useState('');
  const [submittedNotice, setSubmittedNotice] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.customerName.trim()) {
      setError('Please enter your name so we can address your enquiry.');
      return;
    }
    if (!form.sweetChoice.trim()) {
      setError('Please specify the sweets or gift boxes you want to enquire about.');
      return;
    }
    setError('');

    const message = buildBulkEventEnquiryMessage(form);
    const url = buildWhatsAppUrl(message);

    setSubmittedNotice('Opening WhatsApp with your pre-filled event enquiry...');
    window.open(url, '_blank', 'noopener,noreferrer');

    await logEnquiryToServer({
      customerName: form.customerName.trim(),
      customerPhone: form.customerPhone.trim(),
      eventType: form.eventType,
      eventDate: form.eventDate,
      fulfilmentPreference: form.fulfilmentPreference,
      source: 'gift_boxes_form',
      notes: `${form.sweetChoice} | Qty: ${form.quantity}${form.notes ? ` | ${form.notes}` : ''}`,
    });
  };

  return (
    <div className="bg-ivory">
      <section className="pt-4 sm:pt-6">
        <div className="max-w-6xl mx-auto px-3 sm:px-6">
          <div className="rounded-[2rem] sm:rounded-[2.5rem] bg-gradient-to-br from-[#752020] via-brand to-[#551515] text-ivory border border-brand-dark ring-1 ring-inset ring-gold/25 px-6 py-8 sm:px-10 sm:py-12">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-gold-soft">
              <Gift className="w-4 h-4" aria-hidden="true" />
              <span>Functions, Weddings &amp; Festive Gifting</span>
            </span>
            <h1 className="font-serif text-3xl sm:text-5xl font-bold text-ivory mt-2">
              Gift Boxes &amp; Bulk Function Orders
            </h1>
            <p className="text-base sm:text-lg text-ivory/85 mt-2.5 max-w-2xl leading-relaxed">
              From Special Gulab Jamun and Special Balushahi for weddings and dawat to packed boxes of Soan Papdi, Kalakand, and Gulab Jamun—plan your requirement and confirm pricing directly on WhatsApp.
            </p>
          </div>
        </div>
      </section>

      <FunctionsSection />

      {giftProducts.length > 0 && (
        <section className="py-10 sm:py-12">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-6">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-brand">
              Function Specials &amp; Gift Box Options
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {giftProducts.map((product) => (
                <SweetCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="py-12 sm:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="rounded-[2.25rem] bg-white p-6 sm:p-10 border border-line shadow-card">
            <div className="flex items-start gap-3.5 mb-6">
              <div className="w-12 h-12 rounded-2xl bg-gold-soft text-brand flex items-center justify-center shrink-0">
                <CalendarHeart className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-brand">
                  Bulk &amp; Custom Event Enquiry
                </h2>
                <p className="text-sm sm:text-base text-ink-soft mt-1">
                  Share your occasion details and send your pre-filled enquiry directly on WhatsApp.
                </p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="gb-name" className="block text-sm font-medium text-ink mb-1">
                    Your Name *
                  </label>
                  <input
                    id="gb-name"
                    type="text"
                    required
                    value={form.customerName}
                    onChange={(e) => setForm({ ...form, customerName: e.target.value })}
                    placeholder="Enter your name"
                    className="w-full min-h-[46px] px-4 rounded-2xl border border-line bg-ivory text-ink focus:border-brand"
                  />
                </div>
                <div>
                  <label htmlFor="gb-phone" className="block text-sm font-medium text-ink mb-1">
                    Phone / WhatsApp Number
                  </label>
                  <input
                    id="gb-phone"
                    type="tel"
                    value={form.customerPhone}
                    onChange={(e) => setForm({ ...form, customerPhone: e.target.value })}
                    placeholder="+91 ..."
                    className="w-full min-h-[46px] px-4 rounded-2xl border border-line bg-ivory text-ink focus:border-brand"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="gb-event" className="block text-sm font-medium text-ink mb-1">
                    Occasion / Event Type
                  </label>
                  <select
                    id="gb-event"
                    value={form.eventType}
                    onChange={(e) => setForm({ ...form, eventType: e.target.value })}
                    className="w-full min-h-[46px] px-4 rounded-2xl border border-line bg-ivory text-ink focus:border-brand"
                  >
                    <option>Wedding / Reception</option>
                    <option>Dawat / Family Gathering</option>
                    <option>Festive Gifting</option>
                    <option>Corporate / Bulk Order</option>
                    <option>Other Celebration</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="gb-date" className="block text-sm font-medium text-ink mb-1">
                    Event Date (optional)
                  </label>
                  <input
                    id="gb-date"
                    type="date"
                    value={form.eventDate}
                    onChange={(e) => setForm({ ...form, eventDate: e.target.value })}
                    className="w-full min-h-[46px] px-4 rounded-2xl border border-line bg-ivory text-ink focus:border-brand"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="gb-sweet" className="block text-sm font-medium text-ink mb-1">
                    Sweets / Box Selection *
                  </label>
                  <input
                    id="gb-sweet"
                    type="text"
                    required
                    value={form.sweetChoice}
                    onChange={(e) => setForm({ ...form, sweetChoice: e.target.value })}
                    className="w-full min-h-[46px] px-4 rounded-2xl border border-line bg-ivory text-ink focus:border-brand"
                  />
                </div>
                <div>
                  <label htmlFor="gb-qty" className="block text-sm font-medium text-ink mb-1">
                    Estimated Quantity
                  </label>
                  <input
                    id="gb-qty"
                    type="text"
                    value={form.quantity}
                    onChange={(e) => setForm({ ...form, quantity: e.target.value })}
                    placeholder="e.g. 100 Pieces or 20 Boxes"
                    className="w-full min-h-[46px] px-4 rounded-2xl border border-line bg-ivory text-ink focus:border-brand"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="gb-fulfilment" className="block text-sm font-medium text-ink mb-1">
                  Pickup or Delivery Preference
                </label>
                <select
                  id="gb-fulfilment"
                  value={form.fulfilmentPreference}
                  onChange={(e) => setForm({ ...form, fulfilmentPreference: e.target.value })}
                  className="w-full min-h-[46px] px-4 rounded-2xl border border-line bg-ivory text-ink focus:border-brand"
                >
                  <option value="pickup">Store Pickup near Hagarga Cross, Kalaburagi (Exact location on WhatsApp)</option>
                  <option value="delivery">Discuss Local Delivery</option>
                  <option value="undecided">Undecided — Discuss on WhatsApp</option>
                </select>
              </div>

              <div>
                <label htmlFor="gb-notes" className="block text-sm font-medium text-ink mb-1">
                  Additional Notes (optional)
                </label>
                <textarea
                  id="gb-notes"
                  rows={3}
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  placeholder="Any packaging preferences or timing details..."
                  className="w-full p-4 rounded-2xl border border-line bg-ivory text-ink focus:border-brand"
                />
              </div>

              {error && (
                <p role="alert" className="text-sm font-medium text-brand">
                  {error}
                </p>
              )}
              {submittedNotice && (
                <p className="text-sm font-medium text-whatsapp">{submittedNotice}</p>
              )}

              <button
                type="submit"
                className="w-full sm:w-auto min-h-[50px] px-8 py-3 inline-flex items-center justify-center gap-2.5 rounded-full bg-whatsapp hover:bg-whatsapp-dark text-white text-base font-semibold shadow-whatsapp transition-colors cursor-pointer"
              >
                <WhatsAppIcon className="w-5 h-5" />
                <span>Send Event Enquiry on WhatsApp</span>
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
