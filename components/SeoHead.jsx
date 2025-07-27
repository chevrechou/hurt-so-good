// components/SeoHead.js
import Head from 'next/head';

export default function SeoHead({ title, description, url }) {
  return (
    <Head>
      <title>{title}</title>
      <meta name="robots" content="index, follow" />
      <meta name="googlebot" content="index, follow" />
      <meta name="description" content={description} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content="/og-logo.png" />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <meta name="author" content="Hurts So Good Tattoo Studio" />
    </Head>
  );
}
