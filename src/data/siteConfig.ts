/**
 * SINGLE SOURCE OF TRUTH for site-level toggles and navigation.
 *
 *  - `pages`    : turn whole pages on/off. A disabled page is removed from the
 *                 header/footer, excluded from the sitemap, and its URL renders
 *                 the 404 page until you flip `enabled` back to true.
 *  - `navItems` : header / footer menu entries. An item renders only when
 *                 `enabled === true` AND its page (if any) is enabled.
 *
 * Individual journeys are toggled in their own files:
 *   src/content/journeys/<name>.md  ->  `enabled: true | false`, `status: ...`
 */

export type PageKey = "journeys" | "experiences" | "philosophy" | "about" | "contact" | "journal";

export interface PageToggle {
  enabled: boolean;
}

export const pages: Record<PageKey, PageToggle> = {
  journeys: { enabled: true },
  experiences: { enabled: true },
  philosophy: { enabled: true },
  about: { enabled: true },
  contact: { enabled: true },
  // Disabled for now. Flip to `true` to publish /journal and show it in the menus.
  journal: { enabled: false },
};

/** Canonical route for every toggleable page. */
export const pageRoutes: Record<PageKey, string> = {
  journeys: "/journeys",
  experiences: "/experiences",
  philosophy: "/philosophy",
  about: "/about",
  contact: "/contact",
  journal: "/journal",
};

export type NavLocation = "header" | "footer" | "both";

export interface NavItem {
  id: string;
  label: string;
  href: string;
  location: NavLocation;
  order: number;
  enabled: boolean;
  /** Links the item to a page toggle above. Omit for items with no page (e.g. Home). */
  pageKey?: PageKey;
}

export const navItems: NavItem[] = [
  { id: "home", label: "Home", href: "/", location: "footer", order: 0, enabled: true },
  { id: "journeys", label: "Journeys", href: "/journeys", location: "both", order: 10, enabled: true, pageKey: "journeys" },
  { id: "experiences", label: "Experiences", href: "/experiences", location: "both", order: 20, enabled: true, pageKey: "experiences" },
  { id: "philosophy", label: "Philosophy", href: "/philosophy", location: "both", order: 30, enabled: true, pageKey: "philosophy" },
  // Item itself is "enabled", but it stays hidden while pages.journal.enabled is false.
  { id: "journal", label: "Journal", href: "/journal", location: "both", order: 40, enabled: true, pageKey: "journal" },
  { id: "about", label: "About", href: "/about", location: "both", order: 50, enabled: true, pageKey: "about" },
  { id: "contact", label: "Contact", href: "/contact", location: "both", order: 60, enabled: true, pageKey: "contact" },
];

export const site = {
  name: "ViharYatra",
  domain: "ViharYatra.in",
  url: "https://viharyatra.in",
  tagline: "Travel Slow. Explore More.",
  email: "info@viharyatra.in",
  base: "Hyderabad, Telangana, India",
  defaultTransportNote: "Comfortable transport",
} as const;

export function isPageEnabled(key: PageKey | undefined): boolean {
  if (!key) return true;
  return pages[key]?.enabled !== false;
}

/** Items to render for a given menu location, filtered and sorted. */
export function getNavItems(location: "header" | "footer"): NavItem[] {
  return navItems
    .filter((item) => item.enabled === true)
    .filter((item) => item.location === location || item.location === "both")
    .filter((item) => (item.pageKey ? pages[item.pageKey]?.enabled !== false : true))
    .sort((a, b) => a.order - b.order);
}

/**
 * Safe link to a toggleable page: returns its route when enabled, otherwise
 * the fallback — so CTAs never point at a disabled page.
 */
export function pageHref(key: PageKey, fallback = "/"): string {
  return isPageEnabled(key) ? pageRoutes[key] : fallback;
}
