import type { Meta, StoryObj } from "@storybook/react-vite";
import { useEffect, useRef, useState, type RefObject } from "react";
import { expect, within } from "storybook/test";

import {
  BRANDS,
  SCHEMES,
  ThemeMatrixGrid,
} from "../../.storybook/theme-matrix.js";
import {
  BOUNDARY_PAIRS,
  CHART_PAIRS,
  contrastRatio,
  TEXT_PAIRS,
  type Pair,
} from "../../site/lib/contrast.js";
import { cn } from "../lib/cn.js";

/**
 * The contrast contract, measured instead of asserted in a comment.
 *
 * `tokens.css` carries a line saying every foreground/background pair is verified against
 * WCAG AA and to recompute before changing any colour. That was true when it was written
 * and there was nothing to keep it true afterwards — a token edit in `green`/dark could
 * pass every component test while quietly dropping a pair below the floor.
 *
 * This story renders each documented pair in all six brand/scheme combinations and
 * measures what the browser actually paints, so the contract fails here rather than in
 * someone's product. The ratio printed next to each pair is that measurement, taken live
 * in your browser: text needs 4.5:1 (SC 1.4.3), a control's boundary 3:1 (SC 1.4.11).
 */
const meta = {
  title: "Guides/Tokens",
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Elevation, which is not a contrast question.
 *
 * A ratio is the wrong instrument for "does this popup read as floating above that card":
 * at dark-mode luminances every ratio compresses towards 1:1, so the numbers say almost
 * nothing while the step is plainly visible. What must hold is only that the step exists
 * — the tokens have to resolve to different colours — and that is asserted separately
 * from the WCAG floors below.
 */
const ELEVATION_PAIRS = [
  {
    name: "overlay over surface",
    above: "bg-surface-overlay",
    below: "bg-surface",
  },
  { name: "surface over canvas", above: "bg-surface", below: "bg-canvas" },
] as const;

const PAIRS = [...TEXT_PAIRS, ...BOUNDARY_PAIRS, ...CHART_PAIRS];

/**
 * Measures the swatch the way `MeetsItsContrastContract` does, after paint, so the number
 * on the page is the one the browser produced rather than one copied into the source.
 *
 * It re-measures after every render because the toolbar's theme switch re-renders the
 * story while the decorator rewrites `<html>` in an effect of its own; the frame delay
 * lets that land first. Setting the same number again is a no-op, so this settles.
 */
function useMeasuredRatio(
  ref: RefObject<HTMLDivElement | null>,
  read: Pair["read"],
): number | null {
  const [ratio, setRatio] = useState<number | null>(null);

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const swatch = ref.current;
      const sample = swatch?.querySelector('[data-slot="sample"]');
      if (!swatch || !sample) return;
      setRatio(
        contrastRatio(
          getComputedStyle(sample)[read],
          getComputedStyle(swatch).backgroundColor,
        ),
      );
    });
    return () => cancelAnimationFrame(frame);
  });

  return ratio;
}

/** Sample over `against`, tagged so the assertion can find it again. */
function Swatch({ pair }: { pair: Pair }) {
  const ref = useRef<HTMLDivElement>(null);
  const ratio = useMeasuredRatio(ref, pair.read);
  const measured = ratio === null ? "…" : `${ratio.toFixed(2)}:1`;

  return (
    <div
      ref={ref}
      data-pair={pair.name}
      className={cn(
        "flex w-56 items-center gap-2 rounded-(--ui-radius-sm) px-2.5 py-1.5",
        pair.against,
      )}
    >
      {pair.read === "color" ? (
        <>
          <span
            data-slot="sample"
            className={cn(
              "text-(length:--ui-text-xs)/(--ui-text-xs--line-height) font-medium",
              pair.sample,
            )}
          >
            {pair.name}
          </span>
          {/* Same ink as the sample, so it is held to the very ratio it reports. */}
          <span
            className={cn(
              "ms-auto text-(length:--ui-text-xs)/(--ui-text-xs--line-height) tabular-nums",
              pair.sample,
            )}
          >
            {measured}
          </span>
        </>
      ) : (
        <>
          <span
            data-slot="sample"
            aria-hidden
            className={cn("size-4 shrink-0 rounded-full", pair.sample)}
          />
          <span className="text-(length:--ui-text-xs)/(--ui-text-xs--line-height) text-fg">
            {pair.name}
          </span>
          <span className="ms-auto text-(length:--ui-text-xs)/(--ui-text-xs--line-height) text-fg tabular-nums">
            {measured}
          </span>
        </>
      )}
    </div>
  );
}

function PairGroup({ title, pairs }: { title: string; pairs: Pair[] }) {
  return (
    <div className="flex flex-col gap-1">
      <p className="px-2.5 pb-1 text-(length:--ui-text-xs)/(--ui-text-xs--line-height) text-fg-muted">
        {title}
      </p>
      {pairs.map((pair) => (
        <Swatch key={pair.name} pair={pair} />
      ))}
    </div>
  );
}

export const Palette: Story = {
  render: () => (
    <ThemeMatrixGrid labelled>
      {() => (
        <div className="flex flex-col gap-4">
          <PairGroup title="Text · needs 4.5:1" pairs={TEXT_PAIRS} />
          <PairGroup title="Boundaries · need 3:1" pairs={BOUNDARY_PAIRS} />
          <PairGroup title="Chart series · need 3:1" pairs={CHART_PAIRS} />
        </div>
      )}
    </ThemeMatrixGrid>
  ),
};

/**
 * Behaviour check, not a usage example.
 *
 * Every pair, in all six combinations, measured against its WCAG floor.
 */
export const MeetsItsContrastContract: Story = {
  render: Palette.render,
  play: async ({ canvasElement }) => {
    const failures: string[] = [];

    for (const scheme of SCHEMES) {
      for (const brand of BRANDS) {
        const cell = within(canvasElement).getByTestId(
          `cell-${scheme}-${brand}`,
        );

        for (const pair of PAIRS) {
          const swatch = cell.querySelector(`[data-pair="${pair.name}"]`);
          if (!swatch) throw new Error(`no swatch rendered for ${pair.name}`);
          const sample = swatch.querySelector('[data-slot="sample"]');
          if (!sample) throw new Error(`no sample rendered for ${pair.name}`);

          const ratio = contrastRatio(
            getComputedStyle(sample)[pair.read],
            getComputedStyle(swatch).backgroundColor,
          );

          if (ratio < pair.min) {
            failures.push(
              `${scheme}/${brand} — ${pair.name}: ${ratio.toFixed(2)}:1, needs ${pair.min}:1`,
            );
          }
        }
      }
    }

    await expect(failures).toEqual([]);
  },
};

/**
 * Behaviour check, not a usage example.
 *
 * The elevation ladder must stay a ladder. A popup that resolves to the same colour as
 * the card behind it is invisible as a layer, and in dark mode that is exactly what
 * happened before `--ui-surface-overlay` existed: every portalled surface reused
 * `--ui-surface`, and the shadow that was supposed to separate them is nearly
 * imperceptible against a dark background.
 */
export const ElevationStepsApart: Story = {
  render: () => (
    <ThemeMatrixGrid>
      {() => (
        <div className="flex flex-col gap-1">
          {ELEVATION_PAIRS.map((pair) => (
            <div
              key={pair.name}
              data-pair={pair.name}
              className={cn("w-40 rounded-sm p-2", pair.below)}
            >
              <div
                data-slot="above"
                className={cn(
                  "rounded-sm px-2 py-1 text-xs text-fg",
                  pair.above,
                )}
              >
                {pair.name}
              </div>
            </div>
          ))}
        </div>
      )}
    </ThemeMatrixGrid>
  ),
  play: async ({ canvasElement }) => {
    for (const scheme of SCHEMES) {
      for (const brand of BRANDS) {
        const cell = within(canvasElement).getByTestId(
          `cell-${scheme}-${brand}`,
        );

        for (const pair of ELEVATION_PAIRS) {
          const below = cell.querySelector(`[data-pair="${pair.name}"]`);
          if (!below) throw new Error(`no swatch rendered for ${pair.name}`);
          const above = below.querySelector('[data-slot="above"]');
          if (!above) throw new Error(`no upper layer for ${pair.name}`);

          // Light mode is the deliberate exception: overlay and surface are both pure
          // white there and the shadow does the separating, so only dark is asserted.
          if (scheme === "dark" || pair.name === "surface over canvas") {
            await expect(
              `${scheme}/${brand} ${pair.name}: ${getComputedStyle(above).backgroundColor}`,
            ).not.toBe(
              `${scheme}/${brand} ${pair.name}: ${getComputedStyle(below).backgroundColor}`,
            );
          }
        }
      }
    }
  },
};
