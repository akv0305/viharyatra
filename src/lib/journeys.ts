import { getCollection, type CollectionEntry } from "astro:content";
import { isPageEnabled } from "../data/siteConfig";

export type Journey = CollectionEntry<"journeys">;

/**
 * All journeys that should be publicly visible.
 * `enabled: false` removes a journey everywhere. `status: "paused"` keeps it
 * visible (so people can register interest) but marked as paused; use
 * `getActiveJourneys()` when you want to exclude paused ones as well.
 * Returns [] when the whole journeys page group is switched off.
 */
export async function getEnabledJourneys(): Promise<Journey[]> {
  if (!isPageEnabled("journeys")) return [];
  const all = await getCollection("journeys", ({ data }) => data.enabled === true);
  return all.sort((a, b) => a.data.title.localeCompare(b.data.title));
}

/** Enabled and not paused. */
export async function getActiveJourneys(): Promise<Journey[]> {
  return (await getEnabledJourneys()).filter((j) => j.data.status !== "paused");
}

/** Featured, active journeys for the home page. */
export async function getFeaturedJourneys(limit = 3): Promise<Journey[]> {
  return (await getActiveJourneys()).filter((j) => j.data.featured).slice(0, limit);
}

export const journeyHref = (j: Journey) => `/journeys/${j.data.slug}`;

export function uniqueSorted(values: string[]): string[] {
  return [...new Set(values)].sort((a, b) => a.localeCompare(b));
}
