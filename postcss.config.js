// postcss.config.js
const isProd = process.env.NODE_ENV === 'production';

const purgeOptions = {
  content: [
    './app/**/*.{js,jsx,ts,tsx}',
    './components/**/*.{js,jsx,ts,tsx}',
    './pages/**/*.{js,jsx,ts,tsx}',
  ],
  safelist: [/^motion-/, /^framer-/, /^accordion-/, /^open$/, /^swiper-/],
  defaultExtractor: (content) => content.match(/[\w-/:]+(?<!:)/g) || [],
};

module.exports = {
  plugins: {
    'postcss-preset-env': {},            // OK to leave empty options
    // only enable PurgeCSS in prod
    ...(isProd ? { '@fullhuman/postcss-purgecss': purgeOptions } : {}),
  },
};
