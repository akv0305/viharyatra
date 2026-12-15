/**
 * Homepage "Featured Escape" (A ViharYatra Pick).
 *
 * EVERGREEN: the homepage section reads everything from this one object, so you can
 * feature or rotate a destination without touching src/pages/index.astro.
 *
 * To rotate:
 *   1. Import the destination photo below and point `image` at it.
 *   2. Edit title / location / description / imageAlt.
 *   3. Set `interestName` to the destination's name in src/data/destinations.ts
 *      (it must exist in `interestDestinationOptions`; the build fails loudly if not).
 *   4. Update `status` as planning progresses (e.g. "Details Coming Soon").
 *
 * Keep this section free of unconfirmed prices, durations, departure dates,
 * accommodation names and booking availability.
 */
import type { ImageMetadata } from "astro";
import featuredImg from "../assets/photos/destinations/south-india/chikmagalur.jpg";
import { interestDestinationOptions } from "./destinations";

export interface FeaturedEscape {
  /** Small editorial label above the section heading. */
  eyebrow: string;
  /** Section heading. */
  heading: string;
  /** Badge on the photo. */
  badge: string;
  /** Temporary availability status shown as a pill. Change as planning progresses. */
  status: string;
  title: string;
  location: string;
  /** One string per paragraph. */
  description: string[];
  image: ImageMetadata;
  imageAlt: string;
  /** Destination name as used by the interest form on /journeys (preselected by "Register Your Interest"). */
  interestName: string;
  exploreLabel: string;
  interestLabel: string;
  /** Optional: link "Explore" to a dedicated page once one exists. Defaults to the Journeys page. */
  exploreHref?: string;
}

export const featuredEscape: FeaturedEscape = {
  eyebrow: "A ViharYatra Pick",
  heading: "Featured Escape",
  badge: "Featured Escape",
  status: "Details Coming Soon",
  title: "The Coffee Country Escape",
  location: "Chikmagalur, Karnataka, South India",
  description: [
    "Discover the charm of coffee country through beautiful plantations, comfortable stays, regional food and memorable local experiences.",
    "Imagine waking up surrounded by lush greenery, exploring coffee estates, enjoying the local flavours and experiencing the beauty of Karnataka's hills.",
    "We are thoughtfully developing this journey to bring together the right mix of exploration, relaxation and enjoyable group experiences.",
  ],
  image: featuredImg,
  imageAlt: "A tiled-roof plantation house with a smoking chimney among coffee trees and tall forest in Chikmagalur",
  interestName: "Chikmagalur",
  exploreLabel: "Explore This Escape",
  interestLabel: "Register Your Interest",
};

if (!interestDestinationOptions.includes(featuredEscape.interestName)) {
  throw new Error(
    `featuredEscape.interestName "${featuredEscape.interestName}" is not an option in src/data/destinations.ts ` +
      `(interestDestinationOptions). Add the destination there, or fix the name.`,
  );
}
