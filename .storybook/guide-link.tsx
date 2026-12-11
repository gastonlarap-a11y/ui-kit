import type { ReactNode } from "react";

import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../src/components/card/card.js";

/**
 * A card linking to another docs page — a guide, a template — for Getting started.
 *
 * The docs page renders inside the preview iframe, so the link targets the top window: a
 * plain markdown link would load a second Storybook inside this one. `./?path=` resolves
 * against `iframe.html` to the manager's own `index.html`, locally and on Pages alike.
 *
 * It lives here rather than in the MDX because Prettier's MDX parser rewrites JSX
 * comments and splits multi-line `export`s, which leaves the page unparseable.
 */
export function GuideLink({
  to,
  title,
  children,
}: {
  /** The docs page's id without `--docs`, as in its URL: `guides-tokens`. */
  to: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <a
      href={`./?path=/docs/${to}--docs`}
      target="_top"
      className="group rounded-(--ui-radius-lg) no-underline outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
    >
      <Card className="h-full gap-2 p-5 transition-colors duration-(--ui-duration-fast) ease-(--ui-ease-out) group-hover:border-accent">
        <CardHeader>
          <CardTitle className="flex items-center justify-between gap-2">
            {title}
            <span
              aria-hidden
              className="text-fg-muted transition-transform duration-(--ui-duration-fast) ease-(--ui-ease-out) group-hover:translate-x-0.5 rtl:-scale-x-100"
            >
              →
            </span>
          </CardTitle>
          <CardDescription>{children}</CardDescription>
        </CardHeader>
      </Card>
    </a>
  );
}
