import { BUSINESS_CONFIG } from '../config/business';

export function formatRupees(amount) {
  if (typeof amount !== 'number' || Number.isNaN(amount)) return '—';
  return `₹${amount.toLocaleString('en-IN')}`;
}

export const formatINR = formatRupees;

export function buildWhatsAppUrl(message) {
  return `https://wa.me/${BUSINESS_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function buildGeneralEnquiryMessage() {
  return [
    `Hello ${BUSINESS_CONFIG.displayName},`,
    `I saw your sweets catalogue and would like to enquire about today's availability and pickup/delivery.`,
  ].join('\n');
}

export const buildGeneralGreetingMessage = buildGeneralEnquiryMessage;

export function buildLocationEnquiryMessage() {
  return 'Hi Umme Naaz Sweets, please share your exact pickup location near Hagarga Cross, Kalaburagi.';
}

export function buildProductEnquiryMessage({ product, option, quantity }) {
  const safeQty = Math.max(1, Math.floor(Number(quantity) || 1));
  const packLabel = option === 'box' ? 'Box' : 'Piece';
  const packPlural = safeQty === 1 ? packLabel : option === 'box' ? 'Boxes' : 'Pieces';
  const unitPrice = product.pricing?.[option] ?? null;
  const hasPrice = !product.hidePrice && typeof unitPrice === 'number';

  const lines = [
    `Hello ${BUSINESS_CONFIG.displayName},`,
    `I would like to enquire about:`,
    `- Sweet: ${product.name}`,
  ];

  if (hasPrice) {
    const estimate = unitPrice * safeQty;
    const boxNote =
      option === 'box' && product.boxPieces
        ? `, ${product.boxPieces} pieces per box`
        : '';
    const totalPiecesNote =
      option === 'box' && product.boxPieces
        ? ` (${safeQty * product.boxPieces} pieces total)`
        : '';
    lines.push(`- Pack type: ${packLabel} (${formatRupees(unitPrice)} each${boxNote})`);
    lines.push(`- Quantity: ${safeQty} ${packPlural}${totalPiecesNote}`);
    lines.push(`- Estimated price: ${formatRupees(estimate)}`);
  } else {
    lines.push(`- Quantity: ${safeQty} ${packPlural}`);
  }

  lines.push('', 'Please confirm availability and pickup/delivery details.');
  return lines.join('\n');
}

export function buildFunctionEnquiryMessage({
  quantity,
  sweetName = 'Special Gulab Jamun',
  sweetDetail = 'Made with pure khava',
  estimatedPrice = null,
}) {
  const safeQty = Math.max(50, Math.floor(Number(quantity) || 50));

  const lines = [
    `Hello ${BUSINESS_CONFIG.displayName},`,
    `I would like to enquire for a function / wedding:`,
    `- Sweet: ${sweetName} (${sweetDetail})`,
    `- Quantity: ${safeQty} Pieces`,
    typeof estimatedPrice === 'number'
      ? `- Estimated price: Approx. ${formatRupees(estimatedPrice)} (final price to be confirmed on WhatsApp)`
      : null,
    ``,
    `Please confirm pricing, availability, and preparation timing.`,
  ].filter((line) => line !== null);

  return lines.join('\n');
}

export function buildAvailabilityEnquiryMessage(productName) {
  return [
    `Hello ${BUSINESS_CONFIG.displayName},`,
    `I would like to enquire about the availability of ${productName}.`,
    `Please let me know if it is available.`,
  ].join('\n');
}

export function buildBulkEventEnquiryMessage({
  customerName,
  customerPhone,
  eventType,
  eventDate,
  sweetChoice,
  quantity,
  fulfilmentPreference,
  notes,
}) {
  const lines = [
    `Hello ${BUSINESS_CONFIG.displayName},`,
    `I would like to enquire for a bulk / gift box order:`,
    `- Name: ${customerName}`,
    customerPhone ? `- Phone: ${customerPhone}` : null,
    eventType ? `- Occasion: ${eventType}` : null,
    eventDate ? `- Event Date: ${eventDate}` : null,
    `- Sweet / Box: ${sweetChoice}`,
    quantity ? `- Quantity: ${quantity}` : null,
    fulfilmentPreference ? `- Fulfilment: ${fulfilmentPreference}` : null,
    notes ? `- Notes: ${notes}` : null,
    '',
    'Please confirm pricing, availability, and preparation timing.',
  ].filter((line) => line !== null);

  return lines.join('\n');
}

export function buildContactEnquiryMessage({ name, phone, subject, message }) {
  const lines = [
    `Hello ${BUSINESS_CONFIG.displayName},`,
    `I have an enquiry from your website:`,
    `- Name: ${name}`,
    phone ? `- Phone: ${phone}` : null,
    subject ? `- Subject: ${subject}` : null,
    `- Message: ${message}`,
  ].filter((line) => line !== null);

  return lines.join('\n');
}
