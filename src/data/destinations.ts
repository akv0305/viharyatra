/**
 * Destination inspiration for /journeys.
 *
 * IMPORTANT: Only `chikmagalur` is a journey in planning. Everything in
 * `futureDestinations` is a FUTURE DESTINATION IDEA: no itinerary, stay,
 * price, date or availability is implied. Keep descriptions and tags
 * inspirational and non-commercial.
 *
 * To add a destination: add its photo under src/assets/photos/destinations/,
 * import it below and append an entry. Filters and the interest form pick it up.
 */
import type { ImageMetadata } from "astro";

import chikmagalurImg from "../assets/photos/destinations/south-india/chikmagalur.jpg";
import coorgImg from "../assets/photos/destinations/south-india/coorg.png";
import coonoorImg from "../assets/photos/destinations/south-india/coonoor.jpg";
import wayanadImg from "../assets/photos/destinations/south-india/wayanad.jpg";
import munnarImg from "../assets/photos/destinations/south-india/munnar.jpg";
import arakuImg from "../assets/photos/destinations/south-india/araku-valley.jpg";
import keralaImg from "../assets/photos/destinations/south-india/kerala-backwaters.jpg";
import rishikeshImg from "../assets/photos/destinations/north-india/rishikesh.jpg";
import kumaonImg from "../assets/photos/destinations/north-india/kumaon.jpg";
import dharamshalaImg from "../assets/photos/destinations/north-india/dharamshala.jpg";
import udaipurImg from "../assets/photos/destinations/north-india/udaipur.jpg";
import landourImg from "../assets/photos/destinations/north-india/landour-mussoorie.jpg";
import tirthanImg from "../assets/photos/destinations/north-india/tirthan-valley.jpg";
// Meghalaya, Sikkim and Assam files live in the north-india/ folder but belong to the North East region.
import meghalayaImg from "../assets/photos/destinations/north-india/meghalaya.jpg";
import sikkimImg from "../assets/photos/destinations/north-india/sikkim.jpg";
import assamImg from "../assets/photos/destinations/north-india/assam.jpg";
import hostedExperienceImg from "../assets/photos/destinations/experiences/hosted-travel-experience.jpg";

export type RegionKey = "south" | "north" | "north-east";

export const regions: { key: RegionKey; label: string }[] = [
  { key: "south", label: "South India" },
  { key: "north", label: "North India" },
  { key: "north-east", label: "North East India" },
];

export interface Destination {
  /** Used as the form value and for preselecting from "Register Interest". */
  name: string;
  slug: string;
  title: string;
  location: string;
  region: RegionKey;
  description: string;
  tags: string[];
  image: ImageMetadata;
  imageAlt: string;
}

export const futureDestinationLabel = "Future Destination Idea";

export const firstJourney = {
  name: "Chikmagalur",
  slug: "chikmagalur",
  title: "The Coffee Country Escape",
  location: "Chikmagalur, Karnataka",
  badge: "Featured Escape",
  status: "Details Coming Soon",
  description:
    "Discover the charm of coffee country through beautiful plantations, comfortable stays, regional food, local experiences and scenic surroundings.",
  planning:
    "Our first ViharYatra journey is taking shape. We are exploring accommodation, activities and suppliers to create an enjoyable experience with the right balance of relaxation and exploration.",
  image: chikmagalurImg,
  imageAlt: "A plantation guesthouse among coffee trees in Chikmagalur, with a group of travellers chatting in the garden at dusk",
};

export const futureDestinations: Destination[] = [
  // South India
  {
    name: "Coorg", slug: "coorg", title: "The Green Escape", location: "Coorg, Karnataka", region: "south",
    description: "Misty hills, coffee estates and spice-scented trails in the Western Ghats.",
    tags: ["Coffee Estates", "Misty Hills", "Nature Walks"],
    image: coorgImg, imageAlt: "Mist rising over forested hills and a plantation house in Coorg",
  },
  {
    name: "Coonoor", slug: "coonoor", title: "The Nilgiri Slow Escape", location: "Coonoor, Tamil Nadu", region: "south",
    description: "Tea-covered slopes, cool air and unhurried days in the Nilgiri hills.",
    tags: ["Tea Gardens", "Nilgiri Hills", "Slow Mornings"],
    image: coonoorImg, imageAlt: "A bungalow among terraced tea gardens in Coonoor with a traveller photographing the view",
  },
  {
    name: "Wayanad", slug: "wayanad", title: "Into the Green", location: "Wayanad, Kerala", region: "south",
    description: "Dense forest, spice plantations and quiet greenery in Kerala's highlands.",
    tags: ["Forests", "Spice Plantations", "Nature Escapes"],
    image: wayanadImg, imageAlt: "A wooden lodge with a red-tiled roof beside a lake, surrounded by tropical forest in Wayanad",
  },
  {
    name: "Munnar", slug: "munnar", title: "The Tea Garden Retreat", location: "Munnar, Kerala", region: "south",
    description: "Rolling tea gardens and cool mountain air in the Kerala high ranges.",
    tags: ["Tea Gardens", "Mountain Views", "Scenic Drives"],
    image: munnarImg, imageAlt: "A winding path through green tea gardens on the hills of Munnar",
  },
  {
    name: "Araku Valley", slug: "araku-valley", title: "The Eastern Ghats Escape", location: "Araku Valley, Andhra Pradesh", region: "south",
    description: "Coffee-clad hills, local culture and a scenic rail journey through the Eastern Ghats.",
    tags: ["Scenic Railway", "Coffee Hills", "Local Culture"],
    image: arakuImg, imageAlt: "A train curving through green forested hills in the Araku Valley",
  },
  {
    name: "Kerala Backwaters", slug: "kerala-backwaters", title: "Life Along the Backwaters", location: "Kerala Backwaters, Kerala", region: "south",
    description: "Calm waterways, village life and Kerala flavours, experienced at a gentle pace.",
    tags: ["Backwaters", "Kerala Cuisine", "Village Life"],
    image: keralaImg, imageAlt: "A traditional wooden boat moored on a quiet Kerala backwater lined with palms",
  },

  // North India
  {
    name: "Rishikesh", slug: "rishikesh", title: "Riverside Rejuvenation", location: "Rishikesh, Uttarakhand", region: "north",
    description: "Riverside calm where the Ganga leaves the Himalayan foothills, with yoga and a peaceful atmosphere.",
    tags: ["Riverside", "Yoga & Wellness", "Spiritual Atmosphere"],
    image: rishikeshImg, imageAlt: "A turquoise river running through forested hills beside a riverside stay in Rishikesh",
  },
  {
    name: "Kumaon", slug: "kumaon", title: "The Himalayan Hideaway", location: "Kumaon, Uttarakhand", region: "north",
    description: "Quiet hill towns, lakes and Himalayan views in the Kumaon region.",
    tags: ["Himalayan Views", "Hill Towns", "Quiet Retreats"],
    image: kumaonImg, imageAlt: "A lakeside hill town in Kumaon glowing at dusk below the mountains",
  },
  {
    name: "Dharamshala", slug: "dharamshala", title: "The Mountain & Culture Escape", location: "Dharamshala, Himachal Pradesh", region: "north",
    description: "A Himalayan backdrop with Tibetan culture, monasteries and mountain trails.",
    tags: ["Tibetan Culture", "Monasteries", "Mountain Trails"],
    image: dharamshalaImg, imageAlt: "Golden monastery rooftops among forested hills above a valley near Dharamshala",
  },
  {
    name: "Udaipur", slug: "udaipur", title: "The Royal Lakeside Escape", location: "Udaipur, Rajasthan", region: "north",
    description: "Lakes, palaces and old-city lanes in Rajasthan's City of Lakes.",
    tags: ["Lakes & Palaces", "Heritage", "Local Crafts"],
    image: udaipurImg, imageAlt: "A boat on Lake Pichola in golden light beside the old city and palace walls of Udaipur",
  },
  {
    name: "Landour / Mussoorie", slug: "landour-mussoorie", title: "The Quiet Hills Escape", location: "Landour / Mussoorie, Uttarakhand", region: "north",
    description: "Pine-scented ridges, old-world charm and far Himalayan views.",
    tags: ["Quiet Hills", "Himalayan Views", "Cafés & Walks"],
    image: landourImg, imageAlt: "Two travellers on a hillside balcony looking over misty valleys towards the Himalayas",
  },
  {
    name: "Tirthan Valley", slug: "tirthan-valley", title: "The Mountain River Escape", location: "Tirthan Valley, Himachal Pradesh", region: "north",
    description: "A peaceful Himalayan river valley of forests, orchards and village life.",
    tags: ["Mountain River", "Forest Walks", "Village Life"],
    image: tirthanImg, imageAlt: "A footbridge over a rocky mountain river beside green terraces and village houses in Tirthan Valley",
  },

  // North East India
  {
    name: "Meghalaya", slug: "meghalaya", title: "The Living Landscapes Journey", location: "Meghalaya", region: "north-east",
    description: "Living root bridges, waterfalls and the misty hills of the Khasi country.",
    tags: ["Living Root Bridges", "Waterfalls", "Khasi Hills"],
    image: meghalayaImg, imageAlt: "A living root bridge woven from tree roots over a forest stream in Meghalaya",
  },
  {
    name: "Sikkim", slug: "sikkim", title: "The Himalayan Discovery", location: "Sikkim", region: "north-east",
    description: "Monasteries, mountain views and the distinctive culture of the Himalayas.",
    tags: ["Monasteries", "Himalayan Views", "Mountain Culture"],
    image: sikkimImg, imageAlt: "A white and red Himalayan monastery with prayer flags in Sikkim",
  },
  {
    name: "Assam", slug: "assam", title: "The River & Culture Journey", location: "Assam", region: "north-east",
    description: "Brahmaputra landscapes, tea country and the warm culture of Assam.",
    tags: ["River Landscapes", "Tea Country", "Local Culture"],
    image: assamImg, imageAlt: "An aerial view of a riverside Assamese village with farmland and a tin-roofed hall",
  },
];

export const hostedExperience = {
  image: hostedExperienceImg,
  alt: "A mixed group of travellers talking together in a plantation garden at dusk, with their ViharYatra host",
};

export const destinationNote =
  "Destinations shown are part of our future travel inspiration collection and photographs are for illustrative purposes only. Journey itineraries, stays, activities, departure dates and pricing will be published after planning and arrangements are finalised.";

export const disclaimer =
  "Destination photographs are illustrative and represent the character of each location. Actual accommodation and experiences will be shared once individual journeys are finalised.";

  /** Options for the interest form: the first journey, every idea, plus an open choice. */
export const interestDestinationOptions: string[] = [
  firstJourney.name,
  ...futureDestinations.map((d) => d.name),
  "Somewhere else",
];
