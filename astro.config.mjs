import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import sitemap from "@astrojs/sitemap";
import { pages, pageRoutes } from "./src/data/siteConfig.ts";

// Routes of pages switched off in src/data/siteConfig.ts are kept out of the sitemap.
const disabledPrefixes = Object.entries(pages)
  .filter(([, p]) => p.enabled === false)
  .map(([key]) => pageRoutes[key]);

export default defineConfig({
  site: "https://viharyatra.in",
  integrations: [
    sitemap({
      filter: (url) => {
        const path = new URL(url).pathname.replace(/\/$/, "");
        return !disabledPrefixes.some((p) => path === p || path.startsWith(p + "/"));
      },
    }),
  ],
  vite: { plugins: [tailwindcss()] },
});
