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

const background = (element: HTMLElement) =>
  getComputedStyle(element).backgroundColor;

/**
 * Behaviour check, not a usage example.
 *
 * A colour is declared once, as `light-dark()`, on `:root` or on a `[data-theme]`. What
 * makes that enough is that the function is not resolved where it is declared: it
 * resolves on the element that paints with it, by that element's `color-scheme`. If an
 * engine resolved it early, a `.dark` inside a light page would stay light — the failure
 * the six brand × scheme blocks existed to prevent — and a `.light` inside a dark one,
 * which the kit could not do before, would stay dark.
 *
 * Three levels deep, with a different brand on the innermost, so a scheme that only
 * reached the first level, or dropped the brand on the way, fails.
 */
export const ASubtreeHasItsOwnScheme: Story = {
  render: () => {
    const box = "flex flex-col gap-2 rounded-lg bg-canvas p-3 text-fg";
    return (
      <div className="flex flex-col gap-3 text-(length:--ui-text-sm)/(--ui-text-sm--line-height)">
        <div className={`light ${box}`} data-testid="reference-light">
          Light
        </div>
        <div className={`dark ${box}`} data-testid="reference-dark">
          Dark
          <span
            data-testid="reference-dark-accent"
            className="bg-accent p-1 text-accent-fg"
          >
            Accent
          </span>
          <span
            data-theme="green"
            data-testid="reference-dark-green"
            className="bg-accent p-1 text-accent-fg"
          >
            Green accent
          </span>
        </div>
        <div className={`dark ${box}`} data-testid="outer">
          Dark
          <div className={`light ${box}`} data-testid="light-in-dark">
            Light inside dark
            <div
              data-theme="green"
              className={`dark ${box}`}
              data-testid="dark-in-light-in-dark"
            >
              Dark inside light inside dark
              <span
                data-testid="inner-accent"
                className="bg-accent p-1 text-accent-fg"
              >
                Green accent
              </span>
              {/* `--ui-ring` is `var(--ui-accent)`: an alias travels with its scheme too. */}
              <span
                data-testid="inner-ring"
                className="bg-ring p-1 text-accent-fg"
              >
                Ring
              </span>
              <span
                data-testid="inner-shadow"
                className="rounded-sm bg-surface p-1 shadow-(--ui-shadow-md)"
              >
                Shadow
              </span>
            </div>
            <span
              data-testid="light-shadow"
              className="rounded-sm bg-surface p-1 shadow-(--ui-shadow-md)"
            >
              Shadow
            </span>
          </div>
        </div>
      </div>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const light = background(canvas.getByTestId("reference-light"));
    const dark = background(canvas.getByTestId("reference-dark"));
    await expect(light).not.toBe(dark);

    await expect(background(canvas.getByTestId("outer"))).toBe(dark);
    await expect(background(canvas.getByTestId("light-in-dark"))).toBe(light);

    // The innermost is green: its canvas carries green's hue, so it is neither reference.
    const inner = background(canvas.getByTestId("dark-in-light-in-dark"));
    await expect(inner).not.toBe(light);
    await expect(inner).not.toBe(dark);

    const greenInDark = background(canvas.getByTestId("reference-dark-green"));
    await expect(greenInDark).not.toBe(
      background(canvas.getByTestId("reference-dark-accent")),
    );
    await expect(background(canvas.getByTestId("inner-accent"))).toBe(
      greenInDark,
    );
    await expect(background(canvas.getByTestId("inner-ring"))).toBe(
      greenInDark,
    );

    // Same geometry, the colour of its own scheme.
    await expect(
      getComputedStyle(canvas.getByTestId("inner-shadow")).boxShadow,
    ).not.toBe(getComputedStyle(canvas.getByTestId("light-shadow")).boxShadow);
  },
};

/**
 * Behaviour check, not a usage example.
 *
 * `color-scheme: light dark` on a host's root is how it asks the kit to follow the
 * system, with no script and no class. The box below declares it; what it must paint is
 * whichever scheme the reader's system prefers, read here from the same media query.
 *
 * The suite's browsers prefer light, so this run holds the light half. The dark half
 * was measured once by running this story with Playwright's `colorScheme: "dark"`
 * (Chromium 161, Firefox 162, WebKit 27.2): the box went dark, and a box that declares
 * no `color-scheme` at all stayed light — which is what keeps an application that never
 * asked from changing.
 */
export const FollowsTheSystemWhenTheHostAsks: Story = {
  render: () => {
    const box = "rounded-lg bg-canvas p-3 text-fg";
    return (
      <div className="flex flex-col gap-3 text-(length:--ui-text-sm)/(--ui-text-sm--line-height)">
        <div className={`light ${box}`} data-testid="reference-light">
          Light
        </div>
        <div className={`dark ${box}`} data-testid="reference-dark">
          Dark
        </div>
        <div
          className={box}
          style={{ colorScheme: "light dark" }}
          data-testid="system"
        >
          Whatever the system prefers
        </div>
      </div>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const prefersDark = matchMedia("(prefers-color-scheme: dark)").matches;
    await expect(background(canvas.getByTestId("system"))).toBe(
      background(
        canvas.getByTestId(prefersDark ? "reference-dark" : "reference-light"),
      ),
    );
  },
};

/**
 * A class on `<html>` outranks the scheme the host declared, wherever the host wrote it.
 *
 * `:root { color-scheme: light dark }` is how most applications ask to follow the system,
 * and it weighs exactly what `.dark` weighs: written after the kit's import it won on
 * order, and the reader's own choice — the class a theme toggle sets — did nothing. Found
 * in a consumer that had that line. The kit's rule for the document itself is
 * `:root.dark`, which no bare `:root` can tie with.
 */
export const AClassOnTheDocumentOutranksTheHostsScheme: Story = {
  render: () => (
    <div className="dark rounded-lg bg-canvas p-3 text-fg" data-testid="dark">
      Dark
    </div>
  ),
  play: async ({ canvasElement }) => {
    const root = document.documentElement;
    const before = root.className;
    // The host's own line, after everything the kit wrote.
    const host = document.createElement("style");
    host.textContent = ":root { color-scheme: light dark; }";
    document.head.append(host);
    // Painted on the document itself, outside any themed wrapper of the story.
    const probe = document.createElement("div");
    probe.className = "bg-canvas";
    document.body.append(probe);

    try {
      root.classList.remove("dark", "light");
      await expect(getComputedStyle(root).colorScheme).toBe("light dark");

      root.classList.add("dark");
      await expect(getComputedStyle(root).colorScheme).toBe("dark");
      await expect(background(probe)).toBe(
        background(within(canvasElement).getByTestId("dark")),
      );

      root.classList.replace("dark", "light");
      await expect(getComputedStyle(root).colorScheme).toBe("light");
    } finally {
      probe.remove();
      host.remove();
      root.className = before;
    }
  },
};
