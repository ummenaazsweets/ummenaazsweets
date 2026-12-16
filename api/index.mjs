import { connectDatabase, createApp } from '../src/app.js';

const app = createApp();

export default async function handler(req, res) {
  await connectDatabase();

  if (req.url && !req.url.startsWith('/api')) {
    req.url = `/api${req.url.startsWith('/') ? '' : '/'}${req.url}`;
  }

  return app(req, res);
}
