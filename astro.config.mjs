import { defineConfig } from 'astro/config';

// Deploying to https://<user>.github.io/<repo>/ ?  Set base to '/<repo>'.
// Deploying to https://<user>.github.io/ (repo named <user>.github.io)? Leave base as '/'.
export default defineConfig({
  site: 'https://1-berry-1.github.io',
  base: '/',
});
