import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

/**
 * How a component looks is the host's to decide, so none of it is written into a
 * component: the width of a border or a focus ring, a font weight, how far a disabled
 * control fades and how far a button gives are `--ui-*` properties with the kit's value
 * as their default (`src/styles/tokens.css`).
 *
 * A literal in their place — `border`, `outline-2`, `font-medium`, `disabled:opacity-50` —
 * still looks right, and is one more thing an application with a design system of its own
 * has to find and override class by class. This guide refuses it at the source. The
 * properties with a value per component (padding, gaps, sizes) cannot be told from layout
 * by their spelling, so `Guides/Host` holds those by measuring them instead.
 */
const meta = {
  title: "Guides/Look",
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const SOURCES = import.meta.glob<string>(
  [
    "../components/**/*.tsx",
    "../lib/**/*.ts",
    // `chart-frame.tsx` and `icons.tsx` draw too.
    "../lib/**/*.tsx",
    "!../**/*.stories.tsx",
  ],
  { query: "?raw", import: "default", eager: true },
);

/** A comment or a string literal, whichever starts first: only strings hold classes. */
const LEXEME =
  /\/\*[\s\S]*?\*\/|\/\/[^\n]*|"(?:\\.|[^"\\\n])*"|`(?:\\.|[^`\\])*`/g;

/** `data-disabled:opacity-50` → `["data-disabled:", "opacity-50"]`. */
function splitVariant(token: string): [variant: string, utility: string] {
  let depth = 0;
  let cut = -1;
  [...token].forEach((character, index) => {
    if (character === "[" || character === "(") depth += 1;
    else if (character === "]" || character === ")") depth -= 1;
    else if (character === ":" && depth === 0) cut = index;
  });
  return [token.slice(0, cut + 1), token.slice(cut + 1)];
}

/** What to write instead, or nothing when the utility is not a look literal. */
function tokenFor(variant: string, utility: string): string | undefined {
  // `border-0` is the absence of a border, which no host restyles.
  if (/^border(-[trblxyse])?(-[1-9]\d*)?$/.test(utility)) {
    return "border-(length:--ui-border-width)";
  }
  if (/^ring(-[1-9]\d*)?$/.test(utility)) {
    return "ring-(length:--ui-border-width-thick)";
  }
  if (/^outline-[1-9]\d*$/.test(utility)) {
    return "outline-(length:--ui-focus-ring-width)";
  }
  if (
    /^font-(thin|extralight|light|normal|medium|semibold|bold|extrabold|black)$/.test(
      utility,
    )
  ) {
    return "font-(--ui-font-weight-medium)";
  }
  if (/^opacity-\d+$/.test(utility) && variant.includes("disabled")) {
    return "opacity-(--ui-disabled-opacity)";
  }
  if (
    /^-?translate-[xy]-(px|\d+)$/.test(utility) &&
    variant.includes("active")
  ) {
    return "translate-y-(--ui-press-offset)";
  }
  // `backdrop-filter-(--ui-…)` is the property; a blur or a filter written out is not.
  if (
    /^backdrop-(blur|brightness|contrast|grayscale|hue-rotate|invert|opacity|saturate|sepia)(-.+)?$/.test(
      utility,
    ) ||
    /^backdrop-filter-\[/.test(utility)
  ) {
    return "backdrop-filter-(--ui-overlay-backdrop)";
  }
  return undefined;
}

/**
 * What paints a floating surface or a veil carries that layer's effect, in the same
 * string. A host makes `--ui-surface-overlay` translucent and restates one filter; a
 * popup that painted the surface without the filter would show the page through, sharp.
 */
const LAYERS = [
  ["bg-surface-overlay", "backdrop-filter-(--ui-overlay-backdrop)"],
  ["bg-scrim", "backdrop-filter-(--ui-scrim-backdrop)"],
] as const;

function layersWithoutTheirEffect(): string[] {
  const found: string[] = [];
  for (const [file, source] of Object.entries(SOURCES)) {
    for (const lexeme of source.matchAll(LEXEME)) {
      const text = lexeme[0];
      if (text.startsWith("/")) continue;
      const tokens = text.slice(1, -1).split(/\s+/);
      for (const [paint, effect] of LAYERS) {
        if (tokens.includes(paint) && !tokens.includes(effect)) {
          found.push(`${file}: ${paint} without ${effect}`);
        }
      }
    }
  }
  return found;
}

/** Every class a component's source carries, with where it is. */
function lookLiterals(): string[] {
  const found: string[] = [];
  for (const [file, source] of Object.entries(SOURCES)) {
    for (const lexeme of source.matchAll(LEXEME)) {
      const text = lexeme[0];
      if (text.startsWith("/")) continue;
      for (const token of text.slice(1, -1).split(/\s+/)) {
        const [variant, utility] = splitVariant(token);
        const instead = tokenFor(variant, utility);
        if (instead) found.push(`${file}: ${token} → ${variant}${instead}`);
      }
    }
  }
  return found;
}

/** No component writes a look into its classes: each one names the property instead. */
export const NoLookLiteralComesBack: Story = {
  render: () => <p>Reads the kit&apos;s sources; nothing to show.</p>,
  play: async () => {
    // The reader is not blind: it finds what it is meant to find in a string, and
    // leaves a comment that only talks about a border alone.
    await expect(tokenFor("", "border")).toBeDefined();
    await expect(tokenFor("", "border-b-2")).toBeDefined();
    await expect(tokenFor("focus-visible:", "outline-2")).toBeDefined();
    await expect(tokenFor("data-disabled:", "opacity-50")).toBeDefined();
    await expect(tokenFor("", "border-0")).toBeUndefined();
    await expect(tokenFor("", "border-border")).toBeUndefined();
    await expect(tokenFor("", "opacity-0")).toBeUndefined();
    await expect(Object.keys(SOURCES).length).toBeGreaterThan(50);

    await expect(tokenFor("", "backdrop-blur")).toBeDefined();
    await expect(tokenFor("", "backdrop-saturate-150")).toBeDefined();
    await expect(
      tokenFor("", "backdrop-filter-(--ui-bar-backdrop)"),
    ).toBeUndefined();

    await expect(lookLiterals()).toEqual([]);
  },
};

/** Whatever paints a floating surface or a veil carries the effect a host restates. */
export const EveryLayerCarriesItsEffect: Story = {
  render: () => <p>Reads the kit&apos;s sources; nothing to show.</p>,
  play: async () => {
    // Nine sources paint the floating surface and three the veil: it finds them.
    const paints = Object.values(SOURCES).filter((source) =>
      source.includes("bg-surface-overlay"),
    );
    await expect(paints.length).toBeGreaterThanOrEqual(9);
    await expect(layersWithoutTheirEffect()).toEqual([]);
  },
};
