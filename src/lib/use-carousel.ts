"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";

export interface UseCarouselOptions {
  /** The stop shown at first, counted from zero. Defaults to `0`. */
  defaultIndex?: number;
  /**
   * Called with the new stop, counted from zero, whenever another one becomes the
   * current: after a button, a key, a swipe or a scroll. A button or a key that jumps
   * across several stops reports where it is going, once, and not the ones it passes.
   */
  onIndexChange?: (index: number) => void;
}

export interface CarouselInstance {
  /** Give it to the element that scrolls: the hook measures it and scrolls it. */
  viewportRef: (element: HTMLElement | null) => void;
  /** The current stop, counted from zero. */
  index: number;
  /**
   * How many stops there are: the places the viewport can come to rest. One per slide
   * when a slide fills the viewport; fewer when several fit, since the last ones are
   * all in view at the final stop. `0` until the viewport has been measured.
   */
  count: number;
  canGoPrevious: boolean;
  canGoNext: boolean;
  /** Scrolls to a stop. Out of range is clamped to the first or the last. */
  goTo: (index: number) => void;
  previous: () => void;
  next: () => void;
  /**
   * For the viewport: the arrow keys move one stop, mirrored under `dir="rtl"`, and
   * Home and End go to the first and the last. Keys pressed inside a slide are left alone.
   */
  onKeyDown: (event: KeyboardEvent<HTMLElement>) => void;
}

const isRtl = (viewport: HTMLElement) =>
  getComputedStyle(viewport).direction === "rtl";

/**
 * Where the viewport can rest, as distances scrolled from the start: each slide's own
 * start, capped at the end of the track. Measured from the first slide and by box, so
 * it reads the same in both directions and whatever the gap or the slide width.
 */
function stopsOf(viewport: HTMLElement): number[] {
  const [first] = viewport.children;
  if (!first) return [];
  const rtl = isRtl(viewport);
  const origin = first.getBoundingClientRect();
  const furthest = Math.max(0, viewport.scrollWidth - viewport.clientWidth);
  const stops: number[] = [];
  for (const slide of viewport.children) {
    const box = slide.getBoundingClientRect();
    const fromStart = rtl ? origin.right - box.right : box.left - origin.left;
    const stop = Math.min(Math.max(0, fromStart), furthest);
    if (stops.every((known) => Math.abs(known - stop) > 1)) stops.push(stop);
  }
  return stops.sort((a, b) => a - b);
}

function nearest(stops: readonly number[], scrolled: number): number {
  let found = 0;
  stops.forEach((stop, at) => {
    if (Math.abs(stop - scrolled) < Math.abs((stops[found] ?? 0) - scrolled)) {
      found = at;
    }
  });
  return found;
}

/** Without `scrollend`, a scroll is over when no scroll event came for this long. */
const SETTLE_MS = 150;

/** A function, so the check does not narrow `window` away where the type says it is there. */
function hasScrollEnd(): boolean {
  return "onscrollend" in window;
}

/**
 * The behaviour of `Carousel`, with no markup: which stop the scrolling element rests
 * on, how many there are, and the moves between them. The scrolling itself is the
 * browser's — CSS scroll snap — so touch, trackpad and wheel work as they do anywhere;
 * the hook follows the scroll and never fights it. Whether a move is animated is CSS
 * too: `scroll-behavior` on the element you give `viewportRef` to.
 *
 * Use it directly to build a carousel of your own and keep the same behaviour.
 *
 * @example
 * const carousel = useCarousel();
 * <div ref={carousel.viewportRef} className="flex snap-x snap-mandatory overflow-x-auto">
 *   {slides}
 * </div>
 * <button onClick={carousel.next} aria-disabled={!carousel.canGoNext}>Next</button>
 */
export function useCarousel({
  defaultIndex = 0,
  onIndexChange,
}: UseCarouselOptions = {}): CarouselInstance {
  const [viewport, setViewport] = useState<HTMLElement | null>(null);
  const [state, setState] = useState({ index: defaultIndex, count: 0 });

  // The latest callback, so a new function identity does not re-subscribe the scroll.
  const onChange = useRef(onIndexChange);
  useEffect(() => {
    onChange.current = onIndexChange;
  });

  const startAt = useRef(defaultIndex);
  const reported = useRef(defaultIndex);
  /* The stop a button or a key asked for, while the viewport is still travelling to
     it: until it rests, the stops it passes are not where it is. */
  const heading = useRef<number | null>(null);
  const settle = useRef<number | undefined>(undefined);

  const show = useCallback((index: number, count: number) => {
    setState((shown) =>
      shown.index === index && shown.count === count ? shown : { index, count },
    );
    if (index !== reported.current) {
      reported.current = index;
      onChange.current?.(index);
    }
  }, []);

  useEffect(() => {
    if (!viewport) return;
    const element = viewport;
    const settles = hasScrollEnd();

    function follow() {
      const stops = stopsOf(element);
      const at = nearest(stops, Math.abs(element.scrollLeft));
      if (heading.current !== null && heading.current < stops.length) {
        if (heading.current !== at) return;
      }
      heading.current = null;
      show(at, stops.length);
    }
    function rest() {
      heading.current = null;
      follow();
    }
    function onScroll() {
      if (!settles) {
        window.clearTimeout(settle.current);
        settle.current = window.setTimeout(rest, SETTLE_MS);
      }
      follow();
    }
    // A hand on the track takes over from a move that was under way.
    function takeOver() {
      heading.current = null;
    }

    const stops = stopsOf(element);
    const first =
      stops[Math.min(Math.max(0, startAt.current), stops.length - 1)];
    if (first !== undefined && first > 0) {
      element.scrollTo({
        left: isRtl(element) ? -first : first,
        behavior: "instant",
      });
    }
    follow();

    element.addEventListener("scroll", onScroll, { passive: true });
    element.addEventListener("scrollend", rest);
    element.addEventListener("wheel", takeOver, { passive: true });
    element.addEventListener("touchstart", takeOver, { passive: true });
    element.addEventListener("pointerdown", takeOver);
    // A resize moves every stop, and slides can come and go.
    const resized = new ResizeObserver(follow);
    resized.observe(element);
    const children = new MutationObserver(follow);
    children.observe(element, { childList: true });

    return () => {
      window.clearTimeout(settle.current);
      element.removeEventListener("scroll", onScroll);
      element.removeEventListener("scrollend", rest);
      element.removeEventListener("wheel", takeOver);
      element.removeEventListener("touchstart", takeOver);
      element.removeEventListener("pointerdown", takeOver);
      resized.disconnect();
      children.disconnect();
    };
  }, [viewport, show]);

  const goTo = useCallback(
    (index: number) => {
      if (!viewport) return;
      const stops = stopsOf(viewport);
      const target = Math.min(Math.max(0, index), stops.length - 1);
      const stop = stops[target];
      if (stop === undefined) return;
      // Already there: no scroll will follow to say the move is over.
      if (Math.abs(stop - Math.abs(viewport.scrollLeft)) > 1) {
        heading.current = target;
        if (!hasScrollEnd()) {
          window.clearTimeout(settle.current);
          settle.current = window.setTimeout(() => {
            heading.current = null;
          }, SETTLE_MS);
        }
      }
      show(target, stops.length);
      viewport.scrollTo({ left: isRtl(viewport) ? -stop : stop });
    },
    [viewport, show],
  );

  const previous = useCallback(
    () => goTo(state.index - 1),
    [goTo, state.index],
  );
  const next = useCallback(() => goTo(state.index + 1), [goTo, state.index]);

  const onKeyDown = useCallback(
    (event: KeyboardEvent<HTMLElement>) => {
      // A key pressed in a field or on a link inside a slide belongs to it.
      if (event.target !== event.currentTarget) return;
      const forward = isRtl(event.currentTarget) ? "ArrowLeft" : "ArrowRight";
      const back = forward === "ArrowLeft" ? "ArrowRight" : "ArrowLeft";
      if (event.key === forward) next();
      else if (event.key === back) previous();
      else if (event.key === "Home") goTo(0);
      else if (event.key === "End") goTo(state.count - 1);
      else return;
      event.preventDefault();
    },
    [goTo, next, previous, state.count],
  );

  return {
    viewportRef: setViewport,
    index: state.index,
    count: state.count,
    canGoPrevious: state.index > 0,
    canGoNext: state.index < state.count - 1,
    goTo,
    previous,
    next,
    onKeyDown,
  };
}
