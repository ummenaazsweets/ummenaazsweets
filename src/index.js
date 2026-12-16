import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import { connectDatabase, createApp } from './app.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT) || 5000;

async function start() {
  const app = createApp();
  const connected = await connectDatabase();
  if (!connected && !process.env.MONGODB_URI) {
    console.warn('MONGODB_URI not set — POST /api/enquiries will return HTTP 503 until MongoDB is configured');
  }

  const clientDistDir = path.resolve(__dirname, '../dist');
  if (fs.existsSync(clientDistDir)) {
    app.use(
      express.static(clientDistDir, {
        setHeaders(res, filePath) {
          if (filePath.includes(`${path.sep}assets${path.sep}`)) {
            res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
          } else if (filePath.includes(`${path.sep}images${path.sep}`)) {
            res.setHeader('Cache-Control', 'public, max-age=604800');
          } else {
            res.setHeader('Cache-Control', 'no-cache');
          }
        },
      })
    );
    app.get('*', (_req, res) => {
      res.setHeader('Cache-Control', 'no-cache');
      res.sendFile(path.join(clientDistDir, 'index.html'));
    });
  }

  app.listen(PORT, () => {
    console.log(`UMME NAAZ SWEETS API listening on http://localhost:${PORT}`);
  });
}

start();
