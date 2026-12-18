import type {
  HTMLAttributes,
  LiHTMLAttributes,
  ReactNode,
  Ref,
  TimeHTMLAttributes,
} from "react";
import { tv, type VariantProps } from "tailwind-variants";

import { cn } from "../../lib/cn.js";

type ParagraphProps = HTMLAttributes<HTMLParagraphElement> & {
  ref?: Ref<HTMLParagraphElement>;
};

/**
 * What happened to a record, in order: created, paid, refunded. An ordered list, so the
 * sequence is in the markup and not only in the line that joins the markers.
 *
 * Each `TimelineItem` draws its own marker and the line down to the next one; put a
 * `TimelineTitle`, a `TimelineDescription` and a `TimelineTime` inside it. Newest first
 * or oldest first is yours to decide — the list keeps the order you give it.
 *
 * @example
 * <Timeline>
 *   <TimelineItem tone="success">
 *     <TimelineTitle>Invoice paid</TimelineTitle>
 *     <TimelineDescription>Visa ending in 4242.</TimelineDescription>
 *     <TimelineTime dateTime="2026-03-02T10:14">2 March, 10:14</TimelineTime>
 *   </TimelineItem>
 *   <TimelineItem>
 *     <TimelineTitle>Invoice sent</TimelineTitle>
 *     <TimelineTime dateTime="2026-03-01T09:00">1 March, 09:00</TimelineTime>
 *   </TimelineItem>
 * </Timeline>
 */
export function Timeline({
  className,
  ...props
}: HTMLAttributes<HTMLOListElement> & { ref?: Ref<HTMLOListElement> }) {
  return (
    <ol
      data-slot="timeline"
      className={cn("flex flex-col text-fg", className)}
      {...props}
    />
  );
}

export const timelineMarkerVariants = tv({
  base: "flex shrink-0 items-center justify-center rounded-full",
  variants: {
    /** What kind of event this is. Colour only: the title still has to say it. */
    tone: {
      neutral: "",
      accent: "",
      success: "",
      warning: "",
      danger: "",
    },
    /** A circle that holds a glyph, or a plain dot when there is none. */
    shape: {
      glyph: "size-6 [&>svg]:size-3.5",
      dot: "size-2.5",
    },
  },
  compoundVariants: [
    { shape: "glyph", tone: "neutral", class: "bg-muted text-muted-fg" },
    { shape: "glyph", tone: "accent", class: "bg-accent text-accent-fg" },
    { shape: "glyph", tone: "success", class: "bg-success text-success-fg" },
    { shape: "glyph", tone: "warning", class: "bg-warning text-warning-fg" },
    { shape: "glyph", tone: "danger", class: "bg-danger text-danger-fg" },
    // A dot with nothing in it is a boundary, so neutral takes the 3:1 border.
    { shape: "dot", tone: "neutral", class: "bg-border-strong" },
    { shape: "dot", tone: "accent", class: "bg-accent" },
    { shape: "dot", tone: "success", class: "bg-success" },
    { shape: "dot", tone: "warning", class: "bg-warning" },
    { shape: "dot", tone: "danger", class: "bg-danger" },
  ],
  defaultVariants: {
    tone: "neutral",
    shape: "dot",
  },
});

export interface TimelineItemProps
  extends
    LiHTMLAttributes<HTMLLIElement>,
    Pick<VariantProps<typeof timelineMarkerVariants>, "tone"> {
  /** What kind of event this is. Colour only: the title still has to say it. */
  tone?: VariantProps<typeof timelineMarkerVariants>["tone"];
  /**
   * A glyph for the marker, drawn in a circle of the tone's colour. Without one the
   * marker is a dot. Decorative: it is hidden from assistive technology.
   */
  icon?: ReactNode;
  ref?: Ref<HTMLLIElement>;
}

/**
 * One event. The marker and the line to the next item are drawn for you and hidden from
 * assistive technology; the last item draws no line.
 *
 * @example
 * <TimelineItem tone="danger" icon={<AlertGlyph />}>
 *   <TimelineTitle>Payment failed</TimelineTitle>
 * </TimelineItem>
 */
export function TimelineItem({
  tone,
  icon,
  className,
  children,
  ...props
}: TimelineItemProps) {
  return (
    <li
      data-slot="timeline-item"
      className={cn("group/timeline-item flex gap-3", className)}
      {...props}
    >
      {/* A column of its own rather than a line positioned over the list: it needs no
          offset, so it is on the right side under `dir="rtl"` without being told. */}
      <span aria-hidden className="flex flex-col items-center">
        <span
          data-slot="timeline-marker"
          className="flex size-6 shrink-0 items-center justify-center"
        >
          <span
            className={timelineMarkerVariants({
              tone,
              shape: icon ? "glyph" : "dot",
            })}
          >
            {icon}
          </span>
        </span>
        <span
          data-slot="timeline-connector"
          className="w-(--ui-border-width) flex-1 bg-border group-last/timeline-item:hidden"
        />
      </span>
      <div
        data-slot="timeline-content"
        className="flex min-w-0 flex-1 flex-col gap-0.5 pt-0.5 pb-6 group-last/timeline-item:pb-0"
      >
        {children}
      </div>
    </li>
  );
}

/** What happened, in a few words. */
export function TimelineTitle({ className, ...props }: ParagraphProps) {
  return (
    <p
      data-slot="timeline-title"
      className={cn(
        "text-(length:--ui-text-sm)/(--ui-text-sm--line-height) font-(--ui-font-weight-medium) text-fg",
        className,
      )}
      {...props}
    />
  );
}

/** The detail under the title: who, how much, why. */
export function TimelineDescription({ className, ...props }: ParagraphProps) {
  return (
    <p
      data-slot="timeline-description"
      className={cn(
        "text-(length:--ui-text-sm)/(--ui-text-sm--line-height) wrap-break-word text-fg-muted",
        className,
      )}
      {...props}
    />
  );
}

/**
 * When it happened. A `<time>`: pass `dateTime` in a machine-readable form and write
 * the text the way your application formats dates.
 */
export function TimelineTime({
  className,
  ...props
}: TimeHTMLAttributes<HTMLTimeElement> & { ref?: Ref<HTMLTimeElement> }) {
  return (
    <time
      data-slot="timeline-time"
      className={cn(
        "text-(length:--ui-text-xs)/(--ui-text-xs--line-height) text-fg-muted",
        className,
      )}
      {...props}
    />
  );
}
