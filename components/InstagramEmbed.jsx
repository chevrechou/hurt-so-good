import { useEffect } from 'react';

export default function InstagramEmbed() {
  useEffect(() => {
    // Check if script already exists
    const existingScript = document.querySelector('script[src="//www.instagram.com/embed.js"]');
    if (!existingScript) {
      const script = document.createElement('script');
      script.src = "//www.instagram.com/embed.js";
      script.async = true;
      document.body.appendChild(script);
    } else {
      // If it already exists, manually trigger embed processing
      if (window.instgrm && window.instgrm.Embeds) {
        window.instgrm.Embeds.process();
      }
    }
  }, []);

  return (
    <div className="instagram-embed" style={{ textAlign: 'center' }}>
      <h3 style={{ color: '#f5f5f5', fontSize: '1.5rem', marginBottom: '1rem' }}>
        Follow Us on Instagram
      </h3>

      <div
        dangerouslySetInnerHTML={{
          __html: `
          <blockquote
  class="instagram-media"
  data-instgrm-permalink="https://www.instagram.com/hurtssogoodtattoostudio/?utm_source=ig_embed&amp;utm_campaign=loading"
  data-instgrm-version="14"
  style="background:#FFF;border:0;border-radius:3px;box-shadow:0 0 1px 0 rgba(0,0,0,0.5),0 1px 10px 0 rgba(0,0,0,0.15);margin:1px;max-width:540px;min-width:326px;padding:0;width:calc(100% - 2px);"
>
  <a href="https://www.instagram.com/hurtssogoodtattoostudio/?utm_source=ig_embed&amp;utm_campaign=loading" target="_blank" rel="noopener noreferrer">
    View this profile on Instagram
  </a>
</blockquote>
<script async src="https://www.instagram.com/embed.js"></script>

        `,
        }}
      />
    </div>
  );
}
