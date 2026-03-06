// @ts-check
import { defineConfig } from 'astro/config';

import icon from 'astro-icon';

import mdx from '@astrojs/mdx';

import react from '@astrojs/react';

import node from '@astrojs/node';

// https://astro.build/config
export default defineConfig({
  integrations: [icon(), mdx(), react()],

  adapter: node({
    mode: 'standalone'
  })
});