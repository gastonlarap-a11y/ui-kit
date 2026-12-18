"use client";

import {
  Children,
  createContext,
  isValidElement,
  useContext,
  useState,
  type ButtonHTMLAttributes,
  type HTMLAttributes,
  type Ref,
} from "react";

import { cn } from "../../lib/cn.js";
import { ChevronLeftIcon, ChevronRightIcon } from "../../lib/icons.js";
import {
  useCarousel,
  type CarouselInstance,
  type UseCarouselOptions,
} from "../../lib/use-carousel.js";

interface CarouselContextValue extends CarouselInstance {
  slideLabel: (position: number, total: number) => string;
}

const CarouselContext = createContext<CarouselContextValue | null>(null);

/** Which slide this is and out of how many, given by the viewport that holds it. */
const SlidePositionContext = createContext<readonly [number, number] | null>(
  null,
);

function useCarouselContext(part: string): CarouselContextValue {
  const context = useContext(CarouselContext);
  if (!context) throw new Error(`<${part}> must be used inside <Carousel>.`);
  return context;
}

export interface CarouselProps
  extends HTMLAttributes<HTMLDivElement>, UseCarouselOptions {
  /**
   * What a slide is called, from its position and the total: a slide's accessible name,
   * and what a screen reader hears after a move. Defaults to `"2 of 5"`.
   */
  slideLabel?: (position: number, total: number) => string;
  ref?: Ref<HTMLDivElement>;
}

/**
 * A row of slides shown one stop at a time: screenshots, testimonials, a strip of cards.
 * The scrolling is the browser's own — CSS scroll snap — so a swipe, a trackpad and a
 * wheel work as they do everywhere, and the buttons, the dots and the arrow keys move
 * the same scroll.
 *
 * Put the slides in a `CarouselViewport` and the controls wherever the design wants
 * them: `CarouselPrevious`, `CarouselNext` and `CarouselDots` only have to be inside
 * the `Carousel`. A slide fills the viewport by default; give `CarouselSlide` a
 * narrower basis (`className="basis-1/3"`) to show several, and the stops follow.
 *
 * Name it with `aria-label`. It does not play on its own and does not loop, so there
 * is nothing to pause and the buttons say when an end is reached.
 *
 * @example
 * <Carousel aria-label="Customer stories">
 *   <CarouselViewport>
 *     <CarouselSlide>…</CarouselSlide>
 *     <CarouselSlide>…</CarouselSlide>
 *   </CarouselViewport>
 *   <div className="flex items-center justify-between">
 *     <CarouselPrevious />
 *     <CarouselDots />
 *     <CarouselNext />
 *   </div>
 * </Carousel>
 */
export function Carousel({
  defaultIndex,
  onIndexChange,
  slideLabel = (position, total) => `${position} of ${total}`,
  className,
  children,
  ...props
}: CarouselProps) {
  // Nothing is announced until the carousel has moved: where it starts is not news.
  const [moved, setMoved] = useState(false);
  const carousel = useCarousel({
    defaultIndex,
    onIndexChange: (index) => {
      setMoved(true);
      onIndexChange?.(index);
    },
  });
  return (
    <CarouselContext.Provider value={{ ...carousel, slideLabel }}>
      <div
        role="group"
        aria-roledescription="carousel"
        data-slot="carousel"
        className={cn("flex flex-col gap-3 text-fg", className)}
        {...props}
      >
        {children}
        <span role="status" data-slot="carousel-status" className="sr-only">
          {moved ? slideLabel(carousel.index + 1, carousel.count) : null}
        </span>
      </div>
    </CarouselContext.Provider>
  );
}

/**
 * The element that scrolls. Its direct children are the slides — written out or mapped
 * from a list, not wrapped in a component of yours — because it counts them to name
 * each one. It takes the focus, so the arrow keys, Home and End move it; its scrollbar
 * is hidden, since the buttons and the dots say where it is.
 *
 * Moves are animated unless the reader asked for reduced motion.
 */
export function CarouselViewport({
  className,
  children,
  onKeyDown,
  ref,
  ...props
}: HTMLAttributes<HTMLDivElement> & { ref?: Ref<HTMLDivElement> }) {
  const carousel = useCarouselContext("CarouselViewport");
  const slides = Children.toArray(children);
  return (
    <div
      ref={(element) => {
        carousel.viewportRef(element);
        if (typeof ref === "function") ref(element);
        else if (ref) ref.current = element;
      }}
      data-slot="carousel-viewport"
      tabIndex={0}
      onKeyDown={(event) => {
        onKeyDown?.(event);
        if (!event.defaultPrevented) carousel.onKeyDown(event);
      }}
      className={cn(
        "flex snap-x snap-mandatory [scrollbar-width:none] overflow-x-auto overscroll-x-contain rounded-(--ui-radius-lg) motion-safe:scroll-smooth [&::-webkit-scrollbar]:hidden",
        "outline-none focus-visible:outline-(length:--ui-focus-ring-width) focus-visible:outline-offset-(--ui-focus-ring-offset) focus-visible:outline-ring focus-visible:outline-solid",
        className,
      )}
      {...props}
    >
      {slides.map((slide, at) => (
        <SlidePositionContext.Provider
          key={isValidElement(slide) ? slide.key : at}
          value={[at + 1, slides.length]}
        >
          {slide}
        </SlidePositionContext.Provider>
      ))}
    </div>
  );
}

/**
 * One slide: a group named by its position, "2 of 5", unless you give it an
 * `aria-label` of its own. As wide as the viewport by default.
 *
 * @example
 * <CarouselSlide className="basis-1/3">…</CarouselSlide>
 */
export function CarouselSlide({
  className,
  ...props
}: HTMLAttributes<HTMLDivElement> & { ref?: Ref<HTMLDivElement> }) {
  const { slideLabel } = useCarouselContext("CarouselSlide");
  const position = useContext(SlidePositionContext);
  return (
    <div
      role="group"
      aria-roledescription="slide"
      aria-label={position ? slideLabel(position[0], position[1]) : undefined}
      data-slot="carousel-slide"
      className={cn("min-w-0 shrink-0 grow-0 basis-full snap-start", className)}
      {...props}
    />
  );
}

type ControlProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  ref?: Ref<HTMLButtonElement>;
};

const controlClasses = [
  "inline-flex size-(--ui-control-height-sm) shrink-0 items-center justify-center rounded-(--ui-radius-md)",
  "border-(length:--ui-border-width) border-border-strong bg-surface text-fg shadow-(--ui-control-shadow) hover:bg-muted",
  "transition-colors duration-(--ui-duration-fast) ease-(--ui-ease-out)",
  "outline-none focus-visible:outline-(length:--ui-focus-ring-width) focus-visible:outline-offset-(--ui-focus-ring-offset) focus-visible:outline-ring focus-visible:outline-solid",
  "aria-disabled:cursor-not-allowed aria-disabled:opacity-(--ui-disabled-opacity) aria-disabled:hover:bg-surface",
];

/**
 * Moves back one stop. At the first stop it is `aria-disabled` and does nothing, and it
 * keeps the focus it has. Its name defaults to `"Previous slide"`: pass `aria-label`
 * for another language. Children replace the glyph.
 */
export function CarouselPrevious({
  className,
  children,
  onClick,
  ...props
}: ControlProps) {
  const carousel = useCarouselContext("CarouselPrevious");
  return (
    <button
      type="button"
      aria-label="Previous slide"
      data-slot="carousel-previous"
      aria-disabled={!carousel.canGoPrevious || undefined}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) carousel.previous();
      }}
      className={cn(controlClasses, className)}
      {...props}
    >
      {children ?? (
        <ChevronLeftIcon className="size-(--ui-icon-size) rtl:-scale-x-100" />
      )}
    </button>
  );
}

/**
 * Moves forward one stop. At the last stop it is `aria-disabled` and does nothing, and
 * it keeps the focus it has. Its name defaults to `"Next slide"`: pass `aria-label` for
 * another language. Children replace the glyph.
 */
export function CarouselNext({
  className,
  children,
  onClick,
  ...props
}: ControlProps) {
  const carousel = useCarouselContext("CarouselNext");
  return (
    <button
      type="button"
      aria-label="Next slide"
      data-slot="carousel-next"
      aria-disabled={!carousel.canGoNext || undefined}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) carousel.next();
      }}
      className={cn(controlClasses, className)}
      {...props}
    >
      {children ?? (
        <ChevronRightIcon className="size-(--ui-icon-size) rtl:-scale-x-100" />
      )}
    </button>
  );
}

export interface CarouselDotsProps extends HTMLAttributes<HTMLDivElement> {
  /**
   * Accessible name of one dot, from its position and the total. Defaults to
   * `"Go to slide 2"`.
   */
  dotLabel?: (position: number, total: number) => string;
  ref?: Ref<HTMLDivElement>;
}

/**
 * One button per stop: where the carousel is, and a way to jump. The current one is
 * wider as well as coloured, and carries `aria-current`. Its name defaults to
 * `"Slides"`: pass `aria-label` for another language.
 */
export function CarouselDots({
  dotLabel = (position) => `Go to slide ${position}`,
  className,
  ...props
}: CarouselDotsProps) {
  const carousel = useCarouselContext("CarouselDots");
  return (
    <div
      role="group"
      aria-label="Slides"
      data-slot="carousel-dots"
      // As tall as a dot with none yet, so nothing below moves once they are measured.
      className={cn("flex min-h-6 items-center justify-center", className)}
      {...props}
    >
      {Array.from({ length: carousel.count }, (_, at) => (
        <button
          key={at}
          type="button"
          data-slot="carousel-dot"
          aria-label={dotLabel(at + 1, carousel.count)}
          aria-current={at === carousel.index ? "true" : undefined}
          onClick={() => carousel.goTo(at)}
          className={cn(
            // A 24px target around an 8px dot (SC 2.5.8).
            "group/carousel-dot flex size-6 items-center justify-center rounded-full",
            "outline-none focus-visible:outline-(length:--ui-focus-ring-width) focus-visible:outline-ring focus-visible:outline-solid",
          )}
        >
          <span className="h-2 w-2 rounded-full bg-border-strong transition-[width,background-color] duration-(--ui-duration-fast) ease-(--ui-ease-out) group-aria-[current=true]/carousel-dot:w-4 group-aria-[current=true]/carousel-dot:bg-accent" />
        </button>
      ))}
    </div>
  );
}
