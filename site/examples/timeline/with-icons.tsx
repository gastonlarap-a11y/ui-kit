import {
  Timeline,
  TimelineDescription,
  TimelineItem,
  TimelineTitle,
} from "@galarap/ui";
import type { ReactNode } from "react";

/* The kit ships no icon set: these are your application's own glyphs. */
function Glyph({ children }: { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      {children}
    </svg>
  );
}

export function TimelineWithIconsExample() {
  return (
    <Timeline className="w-full max-w-md">
      <TimelineItem
        tone="danger"
        icon={
          <Glyph>
            <path d="M18 6 6 18M6 6l12 12" />
          </Glyph>
        }
      >
        <TimelineTitle>Payment failed</TimelineTitle>
        <TimelineDescription>The card was declined.</TimelineDescription>
      </TimelineItem>
      <TimelineItem
        tone="success"
        icon={
          <Glyph>
            <path d="M20 6 9 17l-5-5" />
          </Glyph>
        }
      >
        <TimelineTitle>Card updated</TimelineTitle>
      </TimelineItem>
      <TimelineItem tone="accent">
        <TimelineTitle>Plan changed to Pro</TimelineTitle>
      </TimelineItem>
    </Timeline>
  );
}
