import mongoose from 'mongoose';

const enquiryItemSchema = new mongoose.Schema(
  {
    productId: { type: String, required: true },
    name: { type: String, required: true },
    option: { type: String, enum: ['piece', 'box', 'custom'], default: 'piece' },
    quantity: { type: Number, required: true, min: 1 },
    unitPrice: { type: Number, default: 0 },
    subtotal: { type: Number, default: 0 },
  },
  { _id: false }
);

const enquirySchema = new mongoose.Schema(
  {
    customerName: { type: String, trim: true, maxlength: 120 },
    customerPhone: { type: String, trim: true, maxlength: 30 },
    eventType: { type: String, trim: true, maxlength: 100 },
    eventDate: { type: String, trim: true, maxlength: 40 },
    fulfilmentPreference: {
      type: String,
      enum: ['pickup', 'delivery', 'undecided'],
      default: 'undecided',
    },
    source: {
      type: String,
      enum: ['product_card', 'enquiry_drawer', 'gift_boxes_form', 'contact_form', 'function_enquiry'],
      default: 'enquiry_drawer',
    },
    items: { type: [enquiryItemSchema], default: [] },
    estimatedTotal: { type: Number, default: 0 },
    notes: { type: String, trim: true, maxlength: 1000 },
  },
  { timestamps: true }
);

export const EnquiryModel = mongoose.models.Enquiry || mongoose.model('Enquiry', enquirySchema);
