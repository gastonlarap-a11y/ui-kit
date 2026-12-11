import type { ClassValue } from "clsx";

import { cn } from "./cn.js";

/**
 * Drops a wrapper's own styling when the part is composed with another component
 * through `render`.
 *
 * Base UI merges the two class strings, and `tailwind-merge` never sees the composed
 * component's classes, so a toolbar item rendering a `danger` Button ended up with the
 * toolbar's `text-fg` over the button's red background — a 3.26:1 contrast failure that
 * axe caught. When you compose, the composed component owns its own appearance; the
 * wrapper only contributes the behaviour.
 *
 * `className` is typed loosely because Base UI also accepts a function of state; that
 * form is passed through untouched by every caller, so it is dropped here as before.
 */
export function composedClassName(
  render: unknown,
  own: ClassValue,
  className: unknown,
): string | undefined {
  const consumer = typeof className === "string" ? className : undefined;
  if (render !== undefined) return consumer;
  return cn(own, consumer);
}
