import type { HTMLAttributes, Ref } from "react";

import { cn } from "../../lib/cn.js";

/**
 * A key the reader presses, as a `<kbd>`. It inherits the host's typeface instead of the
 * browser's monospace default, where glyphs such as `⌘` and `⇧` often render badly.
 *
 * Write the key as a screen reader should say it; give a glyph an `aria-label`
 * (`<Kbd aria-label="Command">⌘</Kbd>`) or `title` if it has no spoken form.
 *
 * @example
 * <KbdGroup>
 *   <Kbd aria-label="Command">⌘</Kbd>
 *   <Kbd>K</Kbd>
 * </KbdGroup>
 */
export function Kbd({
  className,
  ...props
}: HTMLAttributes<HTMLElement> & { ref?: Ref<HTMLElement> }) {
  return (
    <kbd
      data-slot="kbd"
      className={cn(
        "inline-flex h-5 min-w-5 items-center justify-center rounded-(--ui-radius-sm) border-(length:--ui-border-width) border-border bg-muted px-1 [font-family:inherit] text-(length:--ui-text-xs)/none font-(--ui-font-weight-medium) text-fg-muted select-none",
        className,
      )}
      {...props}
    />
  );
}

/** Keys pressed together, such as `⌘ K`. */
export function KbdGroup({
  className,
  ...props
}: HTMLAttributes<HTMLSpanElement> & { ref?: Ref<HTMLSpanElement> }) {
  return (
    <span
      data-slot="kbd-group"
      className={cn("inline-flex items-center gap-1", className)}
      {...props}
    />
  );
}
