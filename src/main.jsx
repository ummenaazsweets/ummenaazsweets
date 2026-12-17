import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import './index.css';
import App from './App.jsx';

const rootElement = document.getElementById('root');
const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);

if (rootElement.hasChildNodes()) {
  hydrateRoot(rootElement, app);
} else {
  createRoot(rootElement).render(app);
}

// Load web fonts non-blocking after first paint; skip on Data Saver mode for 2G/low-end phones
function loadDeferredFonts() {
  if (typeof navigator !== 'undefined' && navigator.connection?.saveData) {
    return;
  }
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href =
    'https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=Poppins:wght@400;500;600&display=swap';
  document.head.appendChild(link);
}

if (typeof window !== 'undefined') {
  const schedule = window.requestIdleCallback || ((cb) => setTimeout(cb, 120));
  window.requestAnimationFrame(() => schedule(loadDeferredFonts));
}
