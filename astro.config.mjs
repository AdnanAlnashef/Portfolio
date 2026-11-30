import { defineConfig } from 'astro/config';

export default defineConfig({
  site: process.env.SITE_URL || 'https://adnan-alnashef.me',
  devToolbar: { enabled: false },
});
