import { dirname, join } from 'path';
import { fileURLToPath } from 'url';

const currentDir = dirname(fileURLToPath(import.meta.url));

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  app: {
    baseURL: '/my-portfolio/',
  },

  components: {
    dirs: [
      {
        path: join(currentDir, './app/components/atoms'),
        prefix: 'Atom',
      },
      {
        path: join(currentDir, './app/components/molecules'),
        prefix: 'Molecule',
      },
      {
        path: join(currentDir, './app/components/organisms'),
        prefix: 'Organism',
      },
    ],
  },

  css: [
    join(currentDir, './app/assets/global.scss'),
    join(currentDir, './app/assets/variables.scss'),
    join(currentDir, './app/assets/fonts.scss'),
  ],

  icon: {
    mode: 'svg',
    provider: 'iconify',
    customCollections: [
      {
        prefix: 'custom',
        dir: join(currentDir, './app/assets/icons'),
      },
    ],
    clientBundle: {
      scan: true,
      includeCustomCollections: true,
      sizeLimitKb: 999999,
    },
  },

  modules: ['@pinia/nuxt', '@nuxt/image', '@nuxt/fonts', '@vueuse/nuxt'],
});