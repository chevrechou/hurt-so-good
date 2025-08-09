// postcss.config.js
const isProd = process.env.NODE_ENV === 'production';
const purgecss = [
  '@fullhuman/postcss-purgecss',
  {
    content: [
      './app/**/*.{js,jsx}',
      './components/**/*.{js,jsx}',
      './pages/**/*.{js,jsx}',
    ],
    safelist: [
      // keep classes added at runtime (Framer Motion, open states, etc.)
      /^motion-/, /^framer-/, /^accordion-/, /^open$/,
      /^swiper-/, // if you use Swiper anywhere
    ],
    defaultExtractor: (content) => content.match(/[\w-/:]+(?<!:)/g) || [],
  },
];

module.exports = {
  plugins: {
    'postcss-preset-env': {},
    ...(isProd ? { [purgecss[0]]: purgecss[1] } : {}),
  },
};
