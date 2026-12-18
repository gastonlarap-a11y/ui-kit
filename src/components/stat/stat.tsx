import type { HTMLAttributes, Ref } from "react";
import { tv, type VariantProps } from "tailwind-variants";

import { cn } from "../../lib/cn.js";
import { ArrowDownIcon, ArrowUpIcon, MinusIcon } from "../../lib/icons.js";

type DivProps = HTMLAttributes<HTMLDivElement> & { ref?: Ref<HTMLDivElement> };
type ParagraphProps = HTMLAttributes<HTMLParagraphElement> & {
  ref?: Ref<HTMLParagraphElement>;
};

/**
 * One number that matters, with what it measures and how it moved: revenue this month,
 * seats in use, time to first response. Compose it with `StatLabel`, `StatValue`,
 * `StatChange` and `StatDescription`.
 *
 * It draws no surface of its own, so it sits in a `Card`, in a grid or in a page header
 * alike. The parts read in source order — label, value, change — which is the sentence a
 * screen reader should hear.
 *
 * @example
 * <Stat>
 *   <StatLabel>Revenue</StatLabel>
 *   <StatValue>$48,210</StatValue>
 *   <StatChange trend="up">+12.4%</StatChange>
 *   <StatDescription>vs. last month</StatDescription>
 * </Stat>
 */
export function Stat({ className, ...props }: DivProps) {
  return (
    <div
      data-slot="stat"
      className={cn("flex min-w-0 flex-col gap-1 text-fg", className)}
      {...props}
    />
  );
}

/** What the number measures. */
export function StatLabel({ className, ...props }: ParagraphProps) {
  return (
    <p
      data-slot="stat-label"
      className={cn(
        "text-(length:--ui-text-sm)/(--ui-text-sm--line-height) text-fg-muted",
        className,
      )}
      {...props}
    />
  );
}

/**
 * The number itself. Figures are tabular, so a value that updates in place does not
 * shift the text beside it.
 */
export function StatValue({ className, ...props }: ParagraphProps) {
  return (
    <p
      data-slot="stat-value"
      className={cn(
        "text-(length:--ui-text-2xl)/(--ui-text-2xl--line-height) font-(--ui-font-weight-semibold) tracking-(--ui-text-2xl--letter-spacing) tabular-nums",
        className,
      )}
      {...props}
    />
  );
}

export const statChangeVariants = tv({
  base: "inline-flex items-center gap-1 text-(length:--ui-text-sm)/(--ui-text-sm--line-height) font-(--ui-font-weight-medium) tabular-nums",
  variants: {
    /** Whether the movement is good news. It picks the colour, nothing else. */
    tone: {
      positive: "text-success",
      negative: "text-danger",
      neutral: "text-fg-muted",
    },
  },
  defaultVariants: {
    tone: "neutral",
  },
});

const TREND_TONE = {
  up: "positive",
  down: "negative",
  flat: "neutral",
} as const;

const TREND_GLYPH = {
  up: ArrowUpIcon,
  down: ArrowDownIcon,
  flat: MinusIcon,
} as const;

export interface StatChangeProps
  extends
    HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof statChangeVariants> {
  /**
   * Whether the movement is good news: it picks the colour.
   *
   * @default follows trend
   */
  tone?: VariantProps<typeof statChangeVariants>["tone"];
  /** The direction the number moved: it picks the arrow. Defaults to `flat`. */
  trend?: "up" | "down" | "flat";
  ref?: Ref<HTMLSpanElement>;
}

/**
 * How the number moved since the last period. `trend` draws the arrow and `tone` the
 * colour; `tone` follows `trend` unless you say otherwise, because up is not always
 * good — churn that went up is `trend="up" tone="negative"`.
 *
 * The arrow and the colour are hidden from assistive technology and no one should have
 * to tell red from green: write the direction into the text, as a sign or a word
 * (`+12.4%`, `down 3 points`).
 *
 * @example
 * <StatChange trend="up" tone="negative">+0.3 pts</StatChange>
 */
export function StatChange({
  trend = "flat",
  tone,
  className,
  children,
  ...props
}: StatChangeProps) {
  const Glyph = TREND_GLYPH[trend];
  return (
    <span
      data-slot="stat-change"
      data-trend={trend}
      className={statChangeVariants({
        tone: tone ?? TREND_TONE[trend],
        className,
      })}
      {...props}
    >
      <Glyph className="size-(--ui-icon-size) shrink-0" />
      {children}
    </span>
  );
}

/** The period or the comparison the change is measured against. */
export function StatDescription({ className, ...props }: ParagraphProps) {
  return (
    <p
      data-slot="stat-description"
      className={cn(
        "text-(length:--ui-text-xs)/(--ui-text-xs--line-height) text-fg-muted",
        className,
      )}
      {...props}
    />
  );
}
