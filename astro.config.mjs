// @ts-check
import { defineConfig } from 'astro/config';

// Testovací adresa. Při ostrém startu se změní na https://mbsokol.cz
// a do public/ přibude soubor CNAME s doménou.
export default defineConfig({
  site: 'https://tj-sokol-mb.github.io',
});
