import { defineConfig } from 'astro/config';

// While the draft lives on GitHub Pages it sits under /lab-website.
// At launch on the custom domain, set site to the new domain and base to '/'.
export default defineConfig({
  site: 'https://priyanshu-kapoor.github.io',
  base: '/lab-website',
  trailingSlash: 'ignore',
});
