import type { AstroGlobal } from "astro";
import { isPageEnabled, type PageKey } from "../data/siteConfig";

/**
 * Call at the top of a toggleable page's frontmatter:
 *
 *   const blocked = guardPage(Astro, "journal");
 *   if (blocked) return blocked;
 *
 * When `pages[key].enabled` is false the visitor is redirected to `/`
 * (a meta-refresh page in static builds). Flip the toggle in
 * src/data/siteConfig.ts to publish the page.
 */
export function guardPage(astro: AstroGlobal, key: PageKey): Response | undefined {
  if (!isPageEnabled(key)) return astro.redirect("/", 302);
}
