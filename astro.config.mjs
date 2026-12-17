import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://wowiptv.online',
  trailingSlash: 'always',
  output: 'static',
  build: {
    format: 'directory',
    inlineStylesheets: 'always',
  },
});
