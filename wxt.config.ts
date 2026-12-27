import { defineConfig } from 'wxt';
import tailwindcss from '@tailwindcss/vite';

// WXT discovers entrypoints/newtab/index.html and creates the new-tab override.
export default defineConfig({
  modules: ['@wxt-dev/module-react'],
  vite: () => ({
    plugins: [tailwindcss()],
  }),
  manifest: ({ mode }) => ({
    name: 'Vale — Private New Tab',
    description: 'A calm, customizable new tab for your everyday workspace.',
    permissions: ['favicon', 'search'],
    icons: {
      16: 'icons/16.png',
      32: 'icons/32.png',
      48: 'icons/48.png',
      128: 'icons/128.png',
    },
    // Development uses WXT's default CSP for hot reload. The production build
    // allows only local code, local styles, and local images and fonts.
    ...(mode === 'production' ? {
      content_security_policy: {
        extension_pages: "default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self'; font-src 'self'; connect-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'; frame-src 'none';",
      },
    } : {}),
  }),
});
