"use client";

import { Drawer as BaseDrawer } from "@base-ui/react/drawer";
import {
  createContext,
  useContext,
  type ComponentProps,
  type HTMLAttributes,
  type Ref,
} from "react";

import { cn } from "../../lib/cn.js";

/**
 * `start` and `end` follow the reading direction; `left` and `right` are the physical
 * edges of the screen whatever the direction is. Both are useful and they are not the
 * same request: a navigation panel belongs at the reading start, while a chart inspector
 * pinned to the right stays right in Arabic too.
 */
export type DrawerSide = "bottom" | "top" | "start" | "end" | "left" | "right";

export interface DrawerProps extends Omit<
  ComponentProps<typeof BaseDrawer.Root>,
  "swipeDirection"
> {
  /**
   * Which edge it enters from. Defaults to `"bottom"`.
   *
   * `"start"` / `"end"` follow the reading direction, `"left"` / `"right"` do not.
   *
   * The swipe direction is derived from it, so a side panel is always dismissed sideways
   * and a sheet downwards. Override `swipeDirection` only if you want them to disagree.
   */
  side?: DrawerSide;
  swipeDirection?: ComponentProps<typeof BaseDrawer.Root>["swipeDirection"];
}

/**
 * The side lives here rather than on `DrawerContent` so that one value drives both the
 * edge it enters from and the direction it is dismissed in. Two independent props were
 * free to disagree, which is how a right-hand panel ends up swiping downwards.
 */
const DrawerSideContext = createContext<DrawerSide>("bottom");

/**
 * Base UI's swipe directions are physical, so `start`/`end` fall back to the LTR reading
 * of themselves. The gesture ends up mirrored in an RTL document — the panel still
 * dismisses toward the edge it came from, which is what the hand expects, because the
 * swipe follows the pointer rather than the axis label.
 */
const swipeBySide = {
  bottom: "down",
  top: "up",
  start: "left",
  end: "right",
  left: "left",
  right: "right",
} as const;

/**
 * A panel that slides in from an edge and can be swiped away. It is `Dialog` plus
 * gestures, so focus trapping, scroll locking and Escape all behave the same.
 *
 * Use it where a dialog would feel wrong: filters and detail panels on a phone, anything
 * the user should be able to flick shut. On a desktop-only surface, a `Dialog` is usually
 * the better fit.
 *
 * `side` sets the edge it enters from and the direction it is swiped away in, from one
 * value — they cannot drift apart.
 *
 * Always give it a `DrawerTitle`; it becomes the accessible name.
 *
 * @example
 * <Drawer>
 *   <DrawerTrigger render={<Button variant="outline">Filters</Button>} />
 *   <DrawerContent>
 *     <DrawerTitle>Filters</DrawerTitle>
 *     <DrawerDescription>Narrow the results.</DrawerDescription>
 *     …
 *   </DrawerContent>
 * </Drawer>
 */
export function Drawer({
  side = "bottom",
  swipeDirection,
  ...props
}: DrawerProps) {
  return (
    <DrawerSideContext.Provider value={side}>
      <BaseDrawer.Root
        swipeDirection={swipeDirection ?? swipeBySide[side]}
        {...props}
      />
    </DrawerSideContext.Provider>
  );
}

export function DrawerTrigger(
  props: ComponentProps<typeof BaseDrawer.Trigger>,
) {
  return <BaseDrawer.Trigger data-slot="drawer-trigger" {...props} />;
}

export function DrawerClose(props: ComponentProps<typeof BaseDrawer.Close>) {
  return <BaseDrawer.Close data-slot="drawer-close" {...props} />;
}

export type DrawerContentProps = ComponentProps<typeof BaseDrawer.Popup>;

/** Bundles the portal, backdrop and viewport so consumers compose only the contents. */
export function DrawerContent({
  className,
  children,
  ...props
}: DrawerContentProps) {
  const side = useContext(DrawerSideContext);

  return (
    <BaseDrawer.Portal>
      <BaseDrawer.Backdrop
        data-slot="drawer-backdrop"
        className={cn(
          "fixed inset-0 bg-scrim backdrop-filter-(--ui-scrim-backdrop)",
          "transition-opacity duration-(--ui-duration-base) ease-(--ui-ease-out)",
          "data-ending-style:opacity-0 data-starting-style:opacity-0",
        )}
      />
      <BaseDrawer.Viewport
        data-slot="drawer-viewport"
        className={cn("fixed inset-0 flex", viewportBySide[side])}
      >
        <BaseDrawer.Popup
          data-slot="drawer-content"
          className={cn(
            "flex flex-col gap-(--ui-surface-gap) border-border bg-surface-overlay p-(--ui-surface-padding) text-fg shadow-(--ui-shadow-lg) backdrop-filter-(--ui-overlay-backdrop)",
            "transition-transform duration-(--ui-duration-base) ease-(--ui-ease-out)",
            popupBySide[side],
            className,
          )}
          {...props}
        >
          {/* The grab handle is decorative: the swipe gesture is an enhancement, and
              the close control is what a keyboard or screen reader user reaches for. */}
          {side === "bottom" ? (
            <div
              aria-hidden
              className="mx-auto h-1 w-10 shrink-0 rounded-full bg-border"
            />
          ) : null}
          <BaseDrawer.Content data-slot="drawer-body" className="contents">
            {children}
          </BaseDrawer.Content>
        </BaseDrawer.Popup>
      </BaseDrawer.Viewport>
    </BaseDrawer.Portal>
  );
}

/**
 * `start`/`end` use the logical utilities, so they follow `dir`. `left`/`right` keep the
 * physical ones on purpose — that is the whole difference between the two.
 */
const viewportBySide = {
  bottom: "items-end",
  top: "items-start",
  start: "justify-start",
  end: "justify-end",
  left: "justify-start rtl:justify-end",
  right: "justify-end rtl:justify-start",
} as const;

const popupBySide = {
  bottom:
    "max-h-[85vh] w-full rounded-t-(--ui-radius-lg) border-t-(length:--ui-border-width)",
  top: "max-h-[85vh] w-full rounded-b-(--ui-radius-lg) border-b-(length:--ui-border-width)",
  start:
    "h-full w-80 max-w-[85vw] rounded-e-(--ui-radius-lg) border-e-(length:--ui-border-width)",
  end: "h-full w-80 max-w-[85vw] rounded-s-(--ui-radius-lg) border-s-(length:--ui-border-width)",
  left: "h-full w-80 max-w-[85vw] rounded-r-(--ui-radius-lg) border-r-(length:--ui-border-width)",
  right:
    "h-full w-80 max-w-[85vw] rounded-l-(--ui-radius-lg) border-l-(length:--ui-border-width)",
} as const;

export function DrawerTitle({
  className,
  ...props
}: ComponentProps<typeof BaseDrawer.Title>) {
  return (
    <BaseDrawer.Title
      data-slot="drawer-title"
      className={cn(
        "text-(length:--ui-text-lg) leading-none font-(--ui-font-weight-semibold) tracking-(--ui-text-lg--letter-spacing)",
        className,
      )}
      {...props}
    />
  );
}

export function DrawerDescription({
  className,
  ...props
}: ComponentProps<typeof BaseDrawer.Description>) {
  return (
    <BaseDrawer.Description
      data-slot="drawer-description"
      className={cn(
        "text-(length:--ui-text-sm)/(--ui-text-sm--line-height) text-fg-muted",
        className,
      )}
      {...props}
    />
  );
}

export function DrawerFooter({
  className,
  ...props
}: HTMLAttributes<HTMLDivElement> & { ref?: Ref<HTMLDivElement> }) {
  return (
    <div
      data-slot="drawer-footer"
      className={cn("flex justify-end gap-2", className)}
      {...props}
    />
  );
}
