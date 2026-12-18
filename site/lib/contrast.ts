/**
 * The colour pairs the kit promises a contrast for, and the arithmetic that measures
 * one. `Guides/Tokens` asserts them in all six brand and scheme combinations; the docs
 * site's Tokens page prints the same measurement, so the two cannot list different pairs.
 */

/** Written out, so the stylesheet is built with them. */
const CHART_FILLS = [
  "bg-chart-1",
  "bg-chart-2",
  "bg-chart-3",
  "bg-chart-4",
  "bg-chart-5",
];

export interface Pair {
  /** Stable id, also what the assertion reports when it fails. */
  name: string;
  /** Class painting the sample: a text colour, or a fill for a non-text boundary. */
  sample: string;
  /** Class painting what the sample sits on. */
  against: string;
  /** Which computed property carries the sample's colour. */
  read: "color" | "backgroundColor";
  /** WCAG floor: 4.5:1 for body text (1.4.3), 3:1 for a UI boundary (1.4.11). */
  min: number;
}

/**
 * Text pairs. Every one of these is a real combination the components render — the ink
 * of a label on a card, of a description on the page, of a button's own foreground on
 * its fill.
 */
export const TEXT_PAIRS: Pair[] = [
  {
    name: "fg on surface",
    sample: "text-fg",
    against: "bg-surface",
    read: "color",
    min: 4.5,
  },
  {
    name: "fg on canvas",
    sample: "text-fg",
    against: "bg-canvas",
    read: "color",
    min: 4.5,
  },
  {
    name: "fg-muted on canvas",
    sample: "text-fg-muted",
    against: "bg-canvas",
    read: "color",
    min: 4.5,
  },
  {
    name: "fg-muted on surface",
    sample: "text-fg-muted",
    against: "bg-surface",
    read: "color",
    min: 4.5,
  },
  {
    name: "muted-fg on muted",
    sample: "text-muted-fg",
    against: "bg-muted",
    read: "color",
    min: 4.5,
  },
  {
    name: "accent-fg on accent",
    sample: "text-accent-fg",
    against: "bg-accent",
    read: "color",
    min: 4.5,
  },
  {
    name: "danger-fg on danger",
    sample: "text-danger-fg",
    against: "bg-danger",
    read: "color",
    min: 4.5,
  },
  /* `danger` as ink rather than fill: the `danger-ghost` button, on whatever it sits on. */
  {
    name: "danger on surface",
    sample: "text-danger",
    against: "bg-surface",
    read: "color",
    min: 4.5,
  },
  {
    name: "danger on canvas",
    sample: "text-danger",
    against: "bg-canvas",
    read: "color",
    min: 4.5,
  },
  /* The accent as ink: the `link` button and the inline link of `PreviewCard`. */
  {
    name: "accent text on surface",
    sample: "text-accent",
    against: "bg-surface",
    read: "color",
    min: 4.5,
  },
  {
    name: "accent text on canvas",
    sample: "text-accent",
    against: "bg-canvas",
    read: "color",
    min: 4.5,
  },
  /* `success` as ink: `StatChange` with a positive tone, on a card or on the page. */
  {
    name: "success on surface",
    sample: "text-success",
    against: "bg-surface",
    read: "color",
    min: 4.5,
  },
  {
    name: "success on canvas",
    sample: "text-success",
    against: "bg-canvas",
    read: "color",
    min: 4.5,
  },
  {
    name: "success-fg on success",
    sample: "text-success-fg",
    against: "bg-success",
    read: "color",
    min: 4.5,
  },
  {
    name: "warning-fg on warning",
    sample: "text-warning-fg",
    against: "bg-warning",
    read: "color",
    min: 4.5,
  },
];

/**
 * Non-text pairs: the shapes that identify a control rather than label it. SC 1.4.11 asks
 * 3:1 of these.
 *
 * `--ui-border` is not among them. It draws what groups, separates and frames — a
 * `Separator`, a table rule, a card outline — and none of those identify a control or its
 * state, which is what 1.4.11 is scoped to. The edge that does identify one is
 * `--ui-border-strong`, and it is asserted here.
 */
export const BOUNDARY_PAIRS: Pair[] = [
  {
    name: "border-strong on surface",
    sample: "bg-border-strong",
    against: "bg-surface",
    read: "backgroundColor",
    min: 3,
  },
  {
    name: "border-strong on canvas",
    sample: "bg-border-strong",
    against: "bg-canvas",
    read: "backgroundColor",
    min: 3,
  },
  {
    name: "accent on surface",
    sample: "bg-accent",
    against: "bg-surface",
    read: "backgroundColor",
    min: 3,
  },
  {
    name: "ring on canvas",
    sample: "bg-ring",
    against: "bg-canvas",
    read: "backgroundColor",
    min: 3,
  },
];

/**
 * The five series colours of the charts, each against both planes a chart sits on. A bar
 * or a line is a graphical object a reader has to make out (SC 1.4.11), so each needs
 * 3:1 — and a brand starts the cycle at a different hue, so all five are measured in all
 * six combinations.
 */
export const CHART_PAIRS: Pair[] = [1, 2, 3, 4, 5].flatMap((slot) =>
  ["surface", "canvas"].map((plane) => ({
    name: `chart-${slot} on ${plane}`,
    sample: CHART_FILLS[slot - 1] ?? "",
    against: plane === "surface" ? "bg-surface" : "bg-canvas",
    read: "backgroundColor" as const,
    min: 3,
  })),
);

/**
 * Converts any CSS colour the browser can paint into sRGB, by painting it.
 *
 * Parsing `oklch(…)` by hand would go stale the moment a token starts using
 * `color-mix()` or a relative colour, and `getComputedStyle` hands back whichever
 * notation was authored. A one-pixel canvas is whatever the user's screen would get,
 * which is the thing WCAG is actually about.
 */
function toSrgb(color: string): [number, number, number] {
  const canvas = document.createElement("canvas");
  canvas.width = 1;
  canvas.height = 1;

  const context = canvas.getContext("2d", { willReadFrequently: true });
  if (!context) throw new Error("no 2d context to resolve colours with");

  // An unparseable colour leaves fillStyle untouched rather than throwing, which would
  // silently measure the sentinel instead of the token.
  const sentinel = "#010203";
  context.fillStyle = sentinel;
  context.fillStyle = color;
  if (context.fillStyle === sentinel && color !== sentinel) {
    throw new Error(`the browser could not parse the colour ${color}`);
  }

  context.fillRect(0, 0, 1, 1);
  const [r, g, b] = context.getImageData(0, 0, 1, 1).data;
  if (r === undefined || g === undefined || b === undefined) {
    throw new Error(`no pixel data for the colour ${color}`);
  }
  return [r / 255, g / 255, b / 255];
}

/** WCAG 2.2 relative luminance, on sRGB components in 0..1. */
function relativeLuminance([r, g, b]: [number, number, number]): number {
  const channel = (value: number) =>
    value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
}

/** WCAG 2.2 contrast ratio between two CSS colours, lighter over darker. */
export function contrastRatio(a: string, b: string): number {
  const [lighter, darker] = [
    relativeLuminance(toSrgb(a)),
    relativeLuminance(toSrgb(b)),
  ].sort((x, y) => y - x);
  if (lighter === undefined || darker === undefined) {
    throw new Error("could not measure both sides of the pair");
  }
  return (lighter + 0.05) / (darker + 0.05);
}
