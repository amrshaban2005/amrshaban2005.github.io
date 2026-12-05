// @ts-check
import { defineConfig } from 'astro/config';
import { loadEnv } from 'vite';

import tailwindcss from '@tailwindcss/vite';

// GitHub supplies this in Actions; local development stays at `/`.
const { GITHUB_REPOSITORY = '' } = loadEnv('', '.', 'GITHUB_');
const [owner, repository] = GITHUB_REPOSITORY.split('/');
const isUserSite = repository?.toLowerCase() === `${owner}.github.io`.toLowerCase();

// https://astro.build/config
export default defineConfig({
  site: owner ? `https://${owner}.github.io` : undefined,
  base: repository && !isUserSite ? `/${repository}` : '/',
  vite: {
    plugins: [tailwindcss()]
  }
});
