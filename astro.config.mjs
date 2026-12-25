import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://rezajahadi.github.io',
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [
    sitemap(),
    {
      name: 'draft-preview',
      hooks: {
        'astro:config:setup': ({ command, updateConfig }) => {
          // Vite's DEV flag also reacts to NODE_ENV during static builds.
          updateConfig({ vite: { define: { __DRAFT_PREVIEW__: String(command === 'dev') } } });
        },
      },
    },
  ],
  devToolbar: { enabled: false },
  markdown: {
    shikiConfig: { themes: { light: 'github-light', dark: 'github-dark' } },
  },
});
