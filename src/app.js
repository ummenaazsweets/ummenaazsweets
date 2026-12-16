import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { rateLimit } from 'express-rate-limit';
import mongoose from 'mongoose';
import { apiRouter } from './routes/api.js';

const mongooseCache = globalThis.__ummeNaazMongooseCache || {
  promise: null,
};
globalThis.__ummeNaazMongooseCache = mongooseCache;

export async function connectDatabase() {
  const mongoUri = process.env.MONGODB_URI;
  if (!mongoUri) {
    return false;
  }

  if (mongoose.connection.readyState === 1) {
    return true;
  }

  // Reset stale promise if connection dropped or is disconnected
  if (mongoose.connection.readyState === 0 || mongoose.connection.readyState === 3) {
    mongooseCache.promise = null;
  }

  if (!mongooseCache.promise) {
    mongooseCache.promise = mongoose
      .connect(mongoUri, {
        bufferCommands: false,
        serverSelectionTimeoutMS: 5000,
        maxPoolSize: 10,
      })
      .then(() => {
        console.log('Connected to MongoDB');
        return true;
      })
      .catch((err) => {
        console.warn('MongoDB connection failed:', err.message);
        mongooseCache.promise = null;
        return false;
      });
  }

  return mongooseCache.promise;
}

function getAllowedOrigins() {
  const configured = (process.env.CLIENT_ORIGIN || '')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);

  const vercelOrigins = [
    process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : '',
    process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : '',
  ].filter(Boolean);

  const devOrigins =
    process.env.NODE_ENV === 'production'
      ? []
      : [
          'http://localhost:5173',
          'http://localhost:4173',
          'http://127.0.0.1:5173',
          'http://127.0.0.1:4173',
        ];

  return new Set([...configured, ...vercelOrigins, ...devOrigins]);
}

export function createApp() {
  const app = express();
  app.set('trust proxy', 1);

  const allowedOrigins = getAllowedOrigins();

  app.use(
    helmet({
      crossOriginResourcePolicy: { policy: 'cross-origin' },
      contentSecurityPolicy: {
        useDefaults: true,
        directives: {
          frameSrc: ["'self'", 'https://www.google.com', 'https://maps.google.com'],
          upgradeInsecureRequests: null,
        },
      },
    })
  );

  app.use(
    cors({
      origin(origin, callback) {
        if (!origin || allowedOrigins.has(origin)) {
          return callback(null, true);
        }
        const err = new Error('Not allowed by CORS');
        err.statusCode = 403;
        return callback(err);
      },
      methods: ['GET', 'POST'],
    })
  );

  const apiLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100,
    standardHeaders: true,
    legacyHeaders: false,
    message: { ok: false, error: 'Too many requests. Please try again later.' },
  });

  app.use(express.json({ limit: '200kb' }));
  app.use('/api', apiLimiter, apiRouter);
  app.use('/api', (_req, res) => {
    res.status(404).json({ ok: false, error: 'API endpoint not found' });
  });

  app.use((err, _req, res, _next) => {
    if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
      return res.status(400).json({ ok: false, error: 'Malformed JSON payload' });
    }
    const status = err.statusCode || err.status || 500;
    if (status >= 500) {
      console.error('[API Error]', err);
    }
    return res.status(status).json({
      ok: false,
      error: status === 403 ? 'CORS origin not allowed' : status < 500 ? err.message : 'Internal server error',
    });
  });

  return app;
}
