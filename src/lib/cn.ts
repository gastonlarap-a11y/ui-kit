import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

/**
 * The utilities that each write one part of a `backdrop-filter`. tailwind-merge lets them
 * sit beside `backdrop-filter-(…)`, which is right in Tailwind's own model and wrong
 * here: the kit's `backdrop-filter-(--ui-overlay-backdrop)` writes the whole property
 * and comes later in the stylesheet, so a consumer's `backdrop-blur-sm` next to it would
 * be dropped in silence. Declared as a conflict, the one written last replaces the other.
 */
const BACKDROP_PARTS = [
  "blur",
  "brightness",
  "contrast",
  "grayscale",
  "hue-rotate",
  "invert",
  "opacity",
  "saturate",
  "sepia",
] as const;

const merge = /* @__PURE__ */ extendTailwindMerge({
  extend: {
    conflictingClassGroups: Object.fromEntries(
      BACKDROP_PARTS.map((part) => [`backdrop-${part}`, ["backdrop-filter"]]),
    ),
  },
});

/**
 * Joins conditional class names and resolves conflicting Tailwind utilities, so a
 * consumer's `className` always beats the component's own defaults instead of
 * depending on stylesheet order.
 */
export function cn(...inputs: ClassValue[]): string {
  return merge(clsx(inputs));
}
