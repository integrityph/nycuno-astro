import { defineConfig } from "astro/config";
import { unified } from '@astrojs/markdown-remark';
import remarkBreaks from 'remark-breaks';
import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath } from "node:url";

export default defineConfig({
  site: "https://integrityph.github.io",
  base: "/nycuno-astro/",
  markdown: {
    processor: unified({
      remarkPlugins: [remarkBreaks],
    }),
  },
  vite: {
    plugins: [tailwindcss()],
    resolve: {
      alias: {
        "@": fileURLToPath(new URL("./src", import.meta.url)),
      },
    },
  },
});