import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import mdx from '@astrojs/mdx';
import react from '@astrojs/react';
import node from '@astrojs/node';
import { remarkReadingTime } from './src/plugins/remarkReadingTime.mjs';

export default defineConfig({
  site: 'https://guia-midnight.example.com',
  output: 'hybrid',
  adapter: node({ mode: 'standalone' }),
  integrations: [tailwind({ applyBaseStyles: false }), mdx(), react()],
  markdown: {
    remarkPlugins: [remarkReadingTime],
  },
  i18n: {
    defaultLocale: 'pt',
    locales: ['pt', 'en'],
    routing: { prefixDefaultLocale: true },
  },
  build: {
    format: 'directory',
  },
});
