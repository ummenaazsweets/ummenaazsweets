import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const ssrDir = path.join(rootDir, 'dist-ssr');
const SITE_URL = 'https://ummenaazsweets.vercel.app';

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function applyRouteSeo(template, { path: routePath, title, description, image }) {
  const canonicalUrl = routePath === '/' ? `${SITE_URL}/` : `${SITE_URL}${routePath}`;
  const safeTitle = escapeHtml(title);
  const safeDesc = escapeHtml(description);
  const safeUrl = escapeHtml(canonicalUrl);
  const safeImage = escapeHtml(image ? `${SITE_URL}${image}` : `${SITE_URL}/images/hero-gulab-jamun.png`);

  return template
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${safeTitle}</title>`)
    .replace(
      /<meta\s+name="description"\s+content="[\s\S]*?"\s*\/>/,
      `<meta\n      name="description"\n      content="${safeDesc}"\n    />`
    )
    .replace(
      /<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/,
      `<link rel="canonical" href="${safeUrl}" />`
    )
    .replace(
      /<meta\s+property="og:title"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:title" content="${safeTitle}" />`
    )
    .replace(
      /<meta\s+property="og:description"\s+content="[\s\S]*?"\s*\/>/,
      `<meta\n      property="og:description"\n      content="${safeDesc}"\n    />`
    )
    .replace(
      /<meta\s+property="og:url"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:url" content="${safeUrl}" />`
    )
    .replace(
      /<meta\s+property="og:image"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:image" content="${safeImage}" />`
    );
}

async function prerender() {
  const templatePath = path.join(distDir, 'index.html');
  const template = fs.readFileSync(templatePath, 'utf-8');

  const marker = '<div id="root"></div>';
  if (!template.includes(marker)) {
    throw new Error('Could not find <div id="root"></div> placeholder in dist/index.html');
  }

  const serverEntryPath = path.join(ssrDir, 'entry-server.js');
  const { render, PRODUCTS } = await import(pathToFileURL(serverEntryPath).href);

  const staticRoutes = [
    {
      path: '/',
      title: 'Umme Naaz Sweets | Famous Gulab Jamun & Traditional Sweets - Hagarga Cross, Kalaburagi',
      description:
        'Umme Naaz Sweets near Hagarga Cross, Kalaburagi - Famous Gulab Jamun, Kalakand, Balushahi & more. Fresh daily, bulk & function orders. Order on WhatsApp +91 7411091123',
    },
    {
      path: '/menu',
      title: 'Menu & Prices | Umme Naaz Sweets — Hagarga Cross, Kalaburagi',
      description:
        'Browse our sweets menu with prices: Gulab Jamun, Kalakand, Balushahi, Soan Papdi, Special Gulab Jamun, and Special Balushahi. Order by piece or box on WhatsApp.',
    },
    {
      path: '/gift-boxes',
      title: 'Gift Boxes & Bulk Function Orders | Umme Naaz Sweets — Kalaburagi',
      description:
        'Order sweet gift boxes and bulk wedding or function sweets in Kalaburagi. Special Gulab Jamun, Special Balushahi, and custom boxes from 50 to 1,000+ pieces.',
    },
    {
      path: '/functions',
      title: 'Functions & Wedding Sweet Orders | Umme Naaz Sweets — Kalaburagi',
      description:
        'Bulk sweet orders for weddings, receptions, and dawat in Kalaburagi. Pure-khava Special Gulab Jamun and Special Balushahi from 50 to 1,000+ pieces.',
    },
    {
      path: '/about',
      title: 'About Umme Naaz Sweets (Naaz Confectionery) — Kalaburagi',
      description:
        'Umme Naaz Sweets is a brand of Naaz Confectionery, Kalaburagi. Fresh daily mithai made with pure khowa, FSSAI Lic No: 21216203000238.',
    },
    {
      path: '/contact',
      title: 'Contact & Store Hours | Umme Naaz Sweets — Hagarga Cross, Kalaburagi',
      description:
        'Umme Naaz Sweets near Hagarga Cross, Kalaburagi (Open Daily 10 AM - 10 PM). Call or WhatsApp +91 7411091123 for exact pickup location and delivery.',
    },
    {
      path: '/visit',
      title: 'Visit & Pickup Info | Umme Naaz Sweets — Hagarga Cross, Kalaburagi',
      description:
        'Opening hours (10 AM - 10 PM daily) and WhatsApp contact (+91 7411091123) for exact pickup location near Hagarga Cross, Kalaburagi.',
    },
  ];

  const productRoutes = PRODUCTS.map((product) => ({
    path: `/product/${product.slug}`,
    title: `${product.name} | Umme Naaz Sweets — Hagarga Cross, Kalaburagi`,
    description: `${product.description} Enquire on WhatsApp +91 7411091123 at Umme Naaz Sweets, Kalaburagi.`,
    image: product.image || undefined,
  }));

  const allRoutes = [...staticRoutes, ...productRoutes];

  for (const route of allRoutes) {
    const appHtml = render(route.path);
    const withSeo = applyRouteSeo(template, route);
    const finalHtml = withSeo.replace(marker, `<div id="root">${appHtml}</div>`);

    const outPath =
      route.path === '/'
        ? path.join(distDir, 'index.html')
        : path.join(distDir, route.path.slice(1), 'index.html');

    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, finalHtml, 'utf-8');
  }

  fs.rmSync(ssrDir, { recursive: true, force: true });
  console.log(`Prerendered ${allRoutes.length} routes into dist/ successfully.`);
}

prerender().catch((err) => {
  console.error('Prerender failed:', err);
  process.exit(1);
});
