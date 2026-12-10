/** Labels shared by the content schema, filters, cards and forms. */

export const journeyTypes = ["retreat", "couple-honeymoon", "teenager", "family-custom"] as const;
export type JourneyType = (typeof journeyTypes)[number];

export const journeyStatuses = ["open", "filling-fast", "curating", "paused"] as const;
export type JourneyStatus = (typeof journeyStatuses)[number];

export const journeyTypeLabels: Record<JourneyType, string> = {
  retreat: "Retreat",
  "couple-honeymoon": "Couple & Honeymoon",
  teenager: "Teenager Trip",
  "family-custom": "Family & Custom",
};

export const journeyStatusLabels: Record<JourneyStatus, string> = {
  open: "Open for enquiries",
  "filling-fast": "Filling fast",
  curating: "Being curated",
  paused: "Paused",
};

/** Tailwind classes for status pills (all on-palette). */
export const journeyStatusStyles: Record<JourneyStatus, string> = {
  open: "bg-forest text-white",
  "filling-fast": "bg-terracotta text-white",
  curating: "bg-sand text-forest ring-1 ring-stone-border",
  paused: "bg-stone text-pine ring-1 ring-stone-border",
};
