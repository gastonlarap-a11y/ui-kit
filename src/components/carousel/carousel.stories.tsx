import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, userEvent, waitFor, within } from "storybook/test";

import { classNameArgType } from "../../../.storybook/arg-types.js";
import {
  expectBrandsDiffer,
  expectSchemesDiffer,
  readPerBrand,
  ThemeMatrixGrid,
} from "../../../.storybook/theme-matrix.js";
import {
  Carousel,
  CarouselDots,
  CarouselNext,
  CarouselPrevious,
  CarouselSlide,
  CarouselViewport,
  type CarouselProps,
} from "./carousel.js";

const meta = {
  title: "Molecules/Carousel",
  component: Carousel,
  argTypes: { className: classNameArgType },
  args: { "aria-label": "Customer stories", className: "w-96" },
  render: (args) => <Example {...args} />,
} satisfies Meta<typeof Carousel>;

export default meta;
type Story = StoryObj<typeof meta>;

/** An array, not a component: the viewport counts its own children. */
const slides = (count: number, className?: string) =>
  Array.from({ length: count }, (_, at) => (
    <CarouselSlide key={at} className={className}>
      <div className="flex h-32 items-center justify-center border-(length:--ui-border-width) border-border bg-surface">
        Slide {at + 1}
      </div>
    </CarouselSlide>
  ));

function Example({
  count = 4,
  slideClassName,
  ...props
}: CarouselProps & { count?: number; slideClassName?: string }) {
  return (
    <Carousel {...props}>
      <CarouselViewport>{slides(count, slideClassName)}</CarouselViewport>
      <div className="flex items-center justify-between">
        <CarouselPrevious />
        <CarouselDots />
        <CarouselNext />
      </div>
    </Carousel>
  );
}

function parts(canvasElement: HTMLElement) {
  const canvas = within(canvasElement);
  const viewport = canvasElement.querySelector<HTMLElement>(
    '[data-slot="carousel-viewport"]',
  );
  if (!viewport) throw new Error("no viewport");
  return {
    canvas,
    viewport,
    previous: canvas.getByRole("button", { name: "Previous slide" }),
    next: canvas.getByRole("button", { name: "Next slide" }),
    status: canvas.getByRole("status"),
    dots: () => canvas.queryAllByRole("button", { name: /^Go to slide/ }),
    current: () =>
      canvas
        .queryAllByRole("button", { name: /^Go to slide/ })
        .findIndex((dot) => dot.getAttribute("aria-current") === "true"),
  };
}

/**
 * Waits for the scroll to come to rest `distance` pixels from the start: there, and no
 * longer moving from one frame to the next — the last pixel of a smooth scroll takes
 * a few frames, and what follows measures boxes.
 */
const restsAt = (viewport: HTMLElement, distance: number) =>
  waitFor(
    async () => {
      const before = viewport.scrollLeft;
      await new Promise((resolve) =>
        requestAnimationFrame(() => requestAnimationFrame(resolve)),
      );
      await expect(viewport.scrollLeft).toBe(before);
      await expect(Math.abs(Math.abs(before) - distance)).toBeLessThanOrEqual(
        1,
      );
    },
    { timeout: 4000 },
  );

/**
 * Where the viewport is, to the pixel the hook itself counts as "at a stop"
 * (`use-carousel.ts`). Not to the fraction: Firefox 162 rests a smooth scroll at 599.67
 * of 600, one run in four.
 */
const isAt = (viewport: HTMLElement, distance: number) =>
  expect(
    Math.abs(Math.abs(viewport.scrollLeft) - distance),
  ).toBeLessThanOrEqual(1);

export const Default: Story = {
  args: { onIndexChange: fn() },
  play: async ({ canvasElement, args }) => {
    const { canvas, viewport, previous, next, status, dots, current } =
      parts(canvasElement);
    // A named group that says what it is, holding slides that say where they are.
    await expect(
      canvas.getByRole("group", { name: "Customer stories" }),
    ).toHaveAttribute("aria-roledescription", "carousel");
    const labels = [
      ...canvasElement.querySelectorAll('[data-slot="carousel-slide"]'),
    ].map((slide) => [
      slide.getAttribute("aria-roledescription"),
      slide.getAttribute("aria-label"),
    ]);
    await expect(labels).toEqual([
      ["slide", "1 of 4"],
      ["slide", "2 of 4"],
      ["slide", "3 of 4"],
      ["slide", "4 of 4"],
    ]);

    // One dot per stop once measured; at the start there is no way back and no news.
    await waitFor(() => expect(dots()).toHaveLength(4));
    await expect(current()).toBe(0);
    await expect(previous).toHaveAttribute("aria-disabled", "true");
    await expect(next).not.toHaveAttribute("aria-disabled");
    await expect(status).toBeEmptyDOMElement();
    // Moves are animated only for a reader who did not ask for less motion.
    await expect(viewport.className.split(" ")).toContain(
      "motion-safe:scroll-smooth",
    );

    await userEvent.click(next);
    await waitFor(() => expect(current()).toBe(1));
    await restsAt(viewport, viewport.clientWidth);
    await expect(args.onIndexChange).toHaveBeenCalledTimes(1);
    await expect(args.onIndexChange).toHaveBeenLastCalledWith(1);
    await expect(status).toHaveTextContent("2 of 4");
    await expect(previous).not.toHaveAttribute("aria-disabled");

    // Back at the start the button is disabled in name only: it keeps the focus it
    // has, and pressing it again does nothing.
    await userEvent.click(previous);
    await restsAt(viewport, 0);
    await expect(previous).toHaveAttribute("aria-disabled", "true");
    await expect(previous).toHaveFocus();
    await userEvent.click(previous);
    await expect(args.onIndexChange).toHaveBeenCalledTimes(2);
    await expect(current()).toBe(0);
  },
};

/** A dot jumps across several stops, and reports where it is going once: not the stops it passes. */
export const ADotJumps: Story = {
  args: { onIndexChange: fn() },
  play: async ({ canvasElement, args }) => {
    const { canvas, viewport, next, dots, current } = parts(canvasElement);
    await waitFor(() => expect(dots()).toHaveLength(4));
    await userEvent.click(
      canvas.getByRole("button", { name: "Go to slide 4" }),
    );
    await expect(current()).toBe(3);
    await restsAt(viewport, viewport.clientWidth * 3);
    await expect(
      (args.onIndexChange as ReturnType<typeof fn>).mock.calls,
    ).toEqual([[3]]);
    await expect(next).toHaveAttribute("aria-disabled", "true");
    await expect(current()).toBe(3);
  },
};

/** The viewport takes the focus: the arrows move one stop, Home and End go to the ends. */
export const KeyboardMovesIt: Story = {
  args: { onIndexChange: fn() },
  play: async ({ canvasElement, args }) => {
    const { viewport, dots, current } = parts(canvasElement);
    await waitFor(() => expect(dots()).toHaveLength(4));
    const width = viewport.clientWidth;

    await userEvent.tab();
    await expect(viewport).toHaveFocus();
    await userEvent.keyboard("{ArrowRight}");
    await restsAt(viewport, width);
    await expect(current()).toBe(1);
    await userEvent.keyboard("{End}");
    await restsAt(viewport, width * 3);
    await expect(current()).toBe(3);
    // Nothing past the end, and no loop.
    await userEvent.keyboard("{ArrowRight}");
    await expect(current()).toBe(3);
    await userEvent.keyboard("{ArrowLeft}");
    await restsAt(viewport, width * 2);
    await expect(current()).toBe(2);
    await userEvent.keyboard("{Home}");
    await restsAt(viewport, 0);
    await expect(current()).toBe(0);
    await expect(
      (args.onIndexChange as ReturnType<typeof fn>).mock.calls,
    ).toEqual([[1], [3], [2], [0]]);
  },
};

/**
 * Behaviour check, not a usage example.
 *
 * A `scrollend` can arrive late: Firefox 162 delivers the one of a move that has just
 * rested after the next key was already pressed. It says nothing about the move under
 * way, so the stops that one passes are still not reported — the dots would run back
 * to where the viewport is and forward again.
 */
export const ALateScrollEndIsNotTheEndOfThisMove: Story = {
  args: { onIndexChange: fn() },
  play: async ({ canvasElement, args }) => {
    const { viewport, dots, current } = parts(canvasElement);
    await waitFor(() => expect(dots()).toHaveLength(4));

    await userEvent.tab();
    await userEvent.keyboard("{End}");
    viewport.dispatchEvent(new Event("scrollend"));
    await expect(current()).toBe(3);
    await restsAt(viewport, viewport.clientWidth * 3);
    await expect(current()).toBe(3);
    await expect(
      (args.onIndexChange as ReturnType<typeof fn>).mock.calls,
    ).toEqual([[3]]);
  },
};

/**
 * A swipe, a wheel or a trackpad scrolls the viewport itself, with no button involved:
 * the dots, the buttons and the announcement follow the scroll.
 */
export const FollowsAScroll: Story = {
  args: { onIndexChange: fn() },
  play: async ({ canvasElement, args }) => {
    const { viewport, previous, status, dots, current } = parts(canvasElement);
    await waitFor(() => expect(dots()).toHaveLength(4));
    viewport.scrollTo({ left: viewport.clientWidth * 2, behavior: "instant" });
    await waitFor(() => expect(current()).toBe(2));
    await expect(args.onIndexChange).toHaveBeenLastCalledWith(2);
    await expect(status).toHaveTextContent("3 of 4");
    await expect(previous).not.toHaveAttribute("aria-disabled");
  },
};

/** `defaultIndex` starts further along, without a move and without news of one. */
export const StartsWhereItIsTold: Story = {
  args: { defaultIndex: 2, onIndexChange: fn() },
  play: async ({ canvasElement, args }) => {
    const { viewport, status, dots, current } = parts(canvasElement);
    await waitFor(() => expect(dots()).toHaveLength(4));
    await expect(current()).toBe(2);
    await isAt(viewport, viewport.clientWidth * 2);
    await expect(args.onIndexChange).not.toHaveBeenCalled();
    await expect(status).toBeEmptyDOMElement();
  },
};

/**
 * Three slides in view: the last three are all on screen at the final stop, so six
 * slides make four stops. A slide still says which of the six it is.
 */
export const SeveralInView: Story = {
  args: { className: "w-[600px]" },
  render: (args) => <Example {...args} count={6} slideClassName="basis-1/3" />,
  play: async ({ canvasElement }) => {
    const { viewport, next, dots, current } = parts(canvasElement);
    await waitFor(() => expect(dots()).toHaveLength(4));
    await expect(
      canvasElement
        .querySelector('[data-slot="carousel-slide"]:last-child')
        ?.getAttribute("aria-label"),
    ).toBe("6 of 6");

    for (const stop of [1, 2, 3]) {
      await userEvent.click(next);
      await restsAt(viewport, 200 * stop);
      await expect(current()).toBe(stop);
    }
    await expect(next).toHaveAttribute("aria-disabled", "true");
    await isAt(viewport, viewport.scrollWidth - viewport.clientWidth);
  },
};

/**
 * Behaviour check, not a usage example.
 *
 * Under `dir="rtl"` the first slide is on the right, "next" travels leftwards — by the
 * button and by the left arrow — and the glyphs point the other way.
 */
export const MirrorsUnderRtl: Story = {
  render: (args) => (
    <div dir="rtl">
      <Example {...args} />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const { viewport, next, dots, current } = parts(canvasElement);
    await waitFor(() => expect(dots()).toHaveLength(4));
    const width = viewport.clientWidth;
    const slide = (at: number) => {
      const found = canvasElement.querySelectorAll(
        '[data-slot="carousel-slide"]',
      )[at];
      if (!found) throw new Error(`no slide ${at}`);
      return found.getBoundingClientRect();
    };
    await expect(slide(0).right).toBeCloseTo(
      viewport.getBoundingClientRect().right,
      0,
    );

    await userEvent.click(next);
    await restsAt(viewport, width);
    await expect(viewport.scrollLeft).toBeLessThan(0);
    // `restsAt` lets go within a pixel of the stop, and with three engines on every
    // core Firefox has been caught two frames short of it (0.73 px, one full run):
    // the edges are compared once they meet, not once the scroll looks finished.
    await waitFor(() =>
      expect(slide(1).right).toBeCloseTo(
        viewport.getBoundingClientRect().right,
        0,
      ),
    );
    await expect(current()).toBe(1);

    viewport.focus();
    await userEvent.keyboard("{ArrowLeft}");
    await restsAt(viewport, width * 2);
    await expect(current()).toBe(2);
    await userEvent.keyboard("{ArrowRight}");
    await restsAt(viewport, width);
    await expect(current()).toBe(1);

    const glyph = next.querySelector("svg");
    if (!glyph) throw new Error("no glyph");
    await expect(getComputedStyle(glyph).scale).toBe("-1 1");
  },
};

export const ThemeMatrix: Story = {
  render: () => (
    <ThemeMatrixGrid>
      {(brand, scheme) => (
        <Example aria-label={`${scheme} ${brand} stories`} className="w-64" />
      )}
    </ThemeMatrixGrid>
  ),
  play: async ({ canvasElement }) => {
    await waitFor(() =>
      expect(
        canvasElement.querySelectorAll('[data-slot="carousel-dot"]'),
      ).toHaveLength(24),
    );
    const currentDot = (cell: HTMLElement) => {
      const dot = cell.querySelector(
        '[data-slot="carousel-dot"][aria-current="true"] > span',
      );
      if (!dot) throw new Error("no current dot in the cell");
      return dot;
    };
    // The current dot carries the brand in both schemes.
    await expectBrandsDiffer(
      readPerBrand(canvasElement, "light", currentDot, "backgroundColor"),
    );
    await expectBrandsDiffer(
      readPerBrand(canvasElement, "dark", currentDot, "backgroundColor"),
    );
    await expectSchemesDiffer(canvasElement);
  },
};
