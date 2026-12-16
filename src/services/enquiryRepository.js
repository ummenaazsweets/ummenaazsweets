import mongoose from 'mongoose';
import { EnquiryModel } from '../models/Enquiry.js';

export class StorageUnavailableError extends Error {
  constructor(message = 'Permanent enquiry storage is currently unavailable. Please send your enquiry directly on WhatsApp.') {
    super(message);
    this.name = 'StorageUnavailableError';
    this.statusCode = 503;
  }
}

export function isMongoReady() {
  return mongoose.connection.readyState === 1;
}

export async function saveEnquiry(payload) {
  if (!isMongoReady()) {
    throw new StorageUnavailableError();
  }

  const doc = await EnquiryModel.create(payload);
  return {
    id: doc._id.toString(),
    storage: 'mongodb',
    createdAt: doc.createdAt,
  };
}
