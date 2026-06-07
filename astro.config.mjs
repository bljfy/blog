import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import vercel from '@astrojs/vercel';

export default defineConfig({
  site: 'https://li-blog.vercel.app',
  output: 'static',
  vite: {
    cacheDir: '.astro-cache/vite',
    optimizeDeps: {
      noDiscovery: true,
      include: [],
      exclude: ['astro']
    }
  },
  integrations: [mdx(), sitemap()],
  markdown: {
    shikiConfig: {
      theme: 'github-light',
      wrap: true
    }
  },
  adapter: vercel({
    imageService: true
  })
});
