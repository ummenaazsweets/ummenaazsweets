import { Router } from 'express';
import { rateLimit } from 'express-rate-limit';
import { BUSINESS_CONFIG } from '../config/business.js';
import { PRODUCTS } from '../data/products.js';
import {
  isMongoReady,
  saveEnquiry,
  StorageUnavailableError,
} from '../services/enquiryRepository.js';

export const apiRouter = Router();

const VALID_FULFILMENT = ['pickup', 'delivery', 'undecided'];
const VALID_SOURCES = [
  'product_card',
  'enquiry_drawer',
  'gift_boxes_form',
  'contact_form',
  'function_enquiry',
];

const enquiryLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 15,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    ok: false,
    error: 'Too many enquiries submitted from this IP. Please try again later or message us on WhatsApp.',
  },
});

function sanitizeProduct(product) {
  const hidePrice = Boolean(product.hidePrice);
  return {
    ...product,
    hidePrice,
    pricing: hidePrice
      ? { piece: null, box: null }
      : {
          piece: typeof product.pricing?.piece === 'number' ? product.pricing.piece : null,
          box: typeof product.pricing?.box === 'number' ? product.pricing.box : null,
        },
  };
}

apiRouter.get('/health', (_req, res) => {
  res.json({
    ok: true,
    service: 'umme-naaz-sweets-api',
    database: isMongoReady() ? 'connected' : 'unavailable',
    timestamp: new Date().toISOString(),
  });
});

apiRouter.get('/config', (_req, res) => {
  res.json({
    ok: true,
    config: {
      ...BUSINESS_CONFIG,
      openingHours: process.env.OPENING_HOURS || BUSINESS_CONFIG.openingHours,
      email: process.env.CONTACT_EMAIL || BUSINESS_CONFIG.email,
    },
  });
});

apiRouter.get('/products', (req, res) => {
  const { category, search, availableOnly } = req.query;
  let results = PRODUCTS.map(sanitizeProduct);

  if (availableOnly === 'true') {
    results = results.filter((item) => item.isAvailable);
  }

  if (category && category !== 'All' && category !== 'All Sweets') {
    results = results.filter((item) =>
      item.categories.some((cat) => cat.toLowerCase() === String(category).toLowerCase())
    );
  }

  if (search && String(search).trim()) {
    const query = String(search).trim().toLowerCase();
    results = results.filter(
      (item) =>
        item.name.toLowerCase().includes(query) ||
        (item.shortDescription || '').toLowerCase().includes(query) ||
        (item.description || '').toLowerCase().includes(query) ||
        item.categories.some((cat) => cat.toLowerCase().includes(query))
    );
  }

  res.json({
    ok: true,
    count: results.length,
    products: results,
  });
});

apiRouter.get('/products/:slug', (req, res) => {
  const product = PRODUCTS.find((item) => item.slug === req.params.slug);
  if (!product) {
    return res.status(404).json({ ok: false, error: 'Product not found' });
  }
  return res.json({ ok: true, product: sanitizeProduct(product) });
});

apiRouter.post('/enquiries', enquiryLimiter, async (req, res, next) => {
  try {
    if (!req.body || typeof req.body !== 'object' || Array.isArray(req.body)) {
      return res.status(400).json({ ok: false, error: 'Invalid request body.' });
    }

    const {
      customerName = '',
      customerPhone = '',
      eventType = '',
      eventDate = '',
      fulfilmentPreference = 'undecided',
      source = 'enquiry_drawer',
      items = [],
      notes = '',
    } = req.body;

    if (typeof fulfilmentPreference !== 'string' || !VALID_FULFILMENT.includes(fulfilmentPreference)) {
      return res.status(400).json({
        ok: false,
        error: 'Invalid fulfilmentPreference. Must be pickup, delivery, or undecided.',
      });
    }

    if (typeof source !== 'string' || !VALID_SOURCES.includes(source)) {
      return res.status(400).json({
        ok: false,
        error: 'Invalid enquiry source.',
      });
    }

    const cleanName = String(customerName).trim().slice(0, 120);
    const cleanPhone = String(customerPhone).trim().slice(0, 30);
    const cleanEventType = String(eventType).trim().slice(0, 100);
    const cleanEventDate = String(eventDate).trim().slice(0, 40);
    const cleanNotes = String(notes).trim().slice(0, 1000);

    if ((source === 'contact_form' || source === 'gift_boxes_form') && !cleanName) {
      return res.status(400).json({
        ok: false,
        error: 'Customer name is required.',
      });
    }

    if (cleanPhone) {
      const digitsOnly = cleanPhone.replace(/\D/g, '');
      if (digitsOnly.length < 7 || digitsOnly.length > 15 || !/^[+\d\s()-]+$/.test(cleanPhone)) {
        return res.status(400).json({
          ok: false,
          error: 'Please provide a valid phone number.',
        });
      }
    }

    if (items !== undefined && !Array.isArray(items)) {
      return res.status(400).json({
        ok: false,
        error: 'Items must be an array.',
      });
    }

    if (Array.isArray(items) && items.length > 50) {
      return res.status(400).json({
        ok: false,
        error: 'Too many items in a single enquiry.',
      });
    }

    const cleanItems = [];
    for (const item of items || []) {
      if (!item || typeof item !== 'object') {
        return res.status(400).json({ ok: false, error: 'Each enquiry item must be an object.' });
      }

      const lookupKey = String(item.productId || item.slug || '').trim();
      const matchedProduct = PRODUCTS.find(
        (p) => p.id === lookupKey || p.slug === lookupKey
      );

      if (!matchedProduct || !matchedProduct.isAvailable) {
        return res.status(400).json({
          ok: false,
          error: `Invalid or unavailable product: ${lookupKey || 'unknown'}.`,
        });
      }

      const option = String(item.option || '').trim();
      if (!matchedProduct.supportedOptions.includes(option)) {
        return res.status(400).json({
          ok: false,
          error: `Unsupported pack option "${option}" for ${matchedProduct.name}.`,
        });
      }

      const rawQty = Number(item.quantity);
      const minQty = matchedProduct.minQty || 1;
      if (!Number.isInteger(rawQty) || rawQty < minQty || rawQty > 10000) {
        return res.status(400).json({
          ok: false,
          error: `Quantity for ${matchedProduct.name} must be an integer between ${minQty} and 10000.`,
        });
      }

      // Never trust frontend prices; compute strictly from server catalogue
      const serverPrice =
        !matchedProduct.hidePrice && typeof matchedProduct.pricing?.[option] === 'number'
          ? matchedProduct.pricing[option]
          : 0;

      cleanItems.push({
        productId: matchedProduct.id,
        name: matchedProduct.name,
        option,
        quantity: rawQty,
        unitPrice: serverPrice,
        subtotal: serverPrice * rawQty,
      });
    }

    if (cleanItems.length === 0 && !cleanNotes) {
      return res.status(400).json({
        ok: false,
        error: 'Please include at least one sweet item or an enquiry message.',
      });
    }

    const estimatedTotal = cleanItems.reduce((sum, item) => sum + item.subtotal, 0);

    const saved = await saveEnquiry({
      customerName: cleanName,
      customerPhone: cleanPhone,
      eventType: cleanEventType,
      eventDate: cleanEventDate,
      fulfilmentPreference,
      source,
      items: cleanItems,
      estimatedTotal,
      notes: cleanNotes,
    });

    return res.status(201).json({
      ok: true,
      enquiryId: saved.id,
      storage: saved.storage,
      estimatedTotal,
      message: 'Enquiry recorded. Please continue on WhatsApp to confirm with UMME NAAZ SWEETS.',
    });
  } catch (err) {
    if (err instanceof StorageUnavailableError) {
      return res.status(503).json({
        ok: false,
        error: err.message,
      });
    }
    return next(err);
  }
});
