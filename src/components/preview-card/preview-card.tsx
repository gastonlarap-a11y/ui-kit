"use client";

import { PreviewCard as BasePreviewCard } from "@base-ui/react/preview-card";
import type { ComponentProps } from "react";

import { cn } from "../../lib/cn.js";
import { composedClassName } from "../../lib/composed-class-name.js";

export type PreviewCardProps = ComponentProps<typeof BasePreviewCard.Root>;

/**
 * A preview of where a link leads, shown when the pointer rests on it — a profile, an
 * article, a repository.
 *
 * The preview is a visual extra for pointer users only: keyboard, touch and screen
 * reader users never see it. So the link must stand on its own, and everything in the
 * preview must also be on the page it points to. Never put an action in it.
 *
 * @example
 * <PreviewCard>
 *   <PreviewCardTrigger href="/people/ada">Ada Lovelace</PreviewCardTrigger>
 *   <PreviewCardContent>
 *     <p>Mathematician, wrote the first published algorithm.</p>
 *   </PreviewCardContent>
 * </PreviewCard>
 */
export function PreviewCard(props: PreviewCardProps) {
  return <BasePreviewCard.Root {...props} />;
}

/**
 * The link. It renders an `<a>`, waits 600ms before opening and 300ms before closing —
 * Base UI's defaults, which `delay` and `closeDelay` change. Styled as an inline link so
 * it sits in running text; pass `render` to compose your router's link.
 */
export function PreviewCardTrigger({
  className,
  ...props
}: ComponentProps<typeof BasePreviewCard.Trigger>) {
  return (
    <BasePreviewCard.Trigger
      data-slot="preview-card-trigger"
      className={composedClassName(
        props.render,
        [
          "rounded-(--ui-radius-sm) font-(--ui-font-weight-medium) text-accent underline decoration-accent/40 underline-offset-4 hover:decoration-accent",
          "outline-none focus-visible:outline-(length:--ui-focus-ring-width) focus-visible:outline-offset-(--ui-focus-ring-offset) focus-visible:outline-ring focus-visible:outline-solid",
        ],
        className,
      )}
      {...props}
    />
  );
}

export type PreviewCardContentProps = ComponentProps<
  typeof BasePreviewCard.Popup
>;

/** Bundles the portal and the positioner, below the link by default. */
export function PreviewCardContent({
  className,
  children,
  ...props
}: PreviewCardContentProps) {
  return (
    <BasePreviewCard.Portal>
      <BasePreviewCard.Positioner
        data-slot="preview-card-positioner"
        sideOffset={8}
        className="z-50"
      >
        <BasePreviewCard.Popup
          data-slot="preview-card-content"
          className={cn(
            "flex w-72 max-w-[var(--available-width)] flex-col gap-2 rounded-(--ui-radius-lg) border-(length:--ui-border-width) border-border bg-surface-overlay p-(--ui-popover-padding) text-fg shadow-(--ui-shadow-lg) backdrop-filter-(--ui-overlay-backdrop)",
            "origin-(--transform-origin) transition-[opacity,transform] duration-(--ui-duration-fast) ease-(--ui-ease-out)",
            "data-ending-style:scale-95 data-ending-style:opacity-0",
            "data-starting-style:scale-95 data-starting-style:opacity-0",
            typeof className === "string" ? className : undefined,
          )}
          {...props}
        >
          {children}
        </BasePreviewCard.Popup>
      </BasePreviewCard.Positioner>
    </BasePreviewCard.Portal>
  );
}
