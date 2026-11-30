// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

/**
 * Routes that render `<meta name="robots" content="noindex, follow">` and
 * therefore must NOT appear in the sitemap (brief 16). Submitting a
 * noindexed URL is a contradictory signal to Google.
 *
 * This list is enforced rather than trusted: tools/check_launch.py reads
 * every built page's robots meta and fails if the sitemap and the pages
 * disagree, so adding a noindex page without adding it here is caught.
 *
 *   /projects/   - five thin pages, no commercial intent (see src/data/projects.ts)
 *   /thanks/     - form landing pages, should never be a search result
 *   /styleguide/ - internal reference
 */
const NOINDEX = ['/projects/', '/thanks/', '/styleguide/'];

// Brief 13.1. Canonical host is www (CLAUDE.md: the apex 308-redirects to it).
export default defineConfig({
  site: 'https://www.arshadhossain.com',
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory' },
  vite: { plugins: [tailwindcss()] },
  integrations: [
    mdx(),
    sitemap({
      filter: (page) => !NOINDEX.some((p) => page.includes(p)),
    }),
  ],
});
