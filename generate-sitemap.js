// generate-sitemap.js
const fs = require('fs');
const { SitemapStream, streamToPromise } = require('sitemap');
const { Readable } = require('stream');

const baseUrl = 'https://hurt-so-good.vercel.app';

const pages = [
  { url: '/', changefreq: 'monthly', priority: 1.0 },
  { url: '/about', changefreq: 'yearly', priority: 0.8 },
  { url: '/booking', changefreq: 'weekly', priority: 0.9 },
  { url: '/artists', changefreq: 'monthly', priority: 0.9 },
  { url: '/contact', changefreq: 'yearly', priority: 0.6 },
  // Add more pages if needed
];

async function generateSitemap() {
  const stream = new SitemapStream({ hostname: baseUrl });
  const xml = await streamToPromise(Readable.from(pages).pipe(stream)).then(data => data.toString());

  fs.writeFileSync('./public/sitemap.xml', xml);
  console.log('✅ sitemap.xml generated in /public');
}

generateSitemap();
