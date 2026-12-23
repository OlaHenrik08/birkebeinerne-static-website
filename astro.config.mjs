import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

// Statisk nettside. Trenger du database senere: se «Database og Docker» i README.md.
export default defineConfig({
  site: 'https://example.com', // bytt til ditt eget domene
  trailingSlash: 'always',
  integrations: [mdx()],
});
