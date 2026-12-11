import { expect } from "storybook/test";

/**
 * At phone width nothing may push the page sideways. On failure it names the deepest
 * elements that reach past the viewport, which is where the fix goes.
 */
export async function expectNoHorizontalScroll() {
  const limit = window.innerWidth;
  /* Content inside a box that clips or scrolls sideways — a table's scroll container —
     does not move the page; only the box itself can. */
  const clipped = (el: HTMLElement) => {
    for (
      let a = el.parentElement;
      a && a !== document.body;
      a = a.parentElement
    ) {
      if (getComputedStyle(a).overflowX !== "visible") return true;
    }
    return false;
  };
  const overflowing = [
    ...document.body.querySelectorAll<HTMLElement>("*"),
  ].filter(
    (el) => el.getBoundingClientRect().right > limit + 1 && !clipped(el),
  );
  const deepest = overflowing
    .filter(
      (el) => !overflowing.some((other) => other !== el && el.contains(other)),
    )
    .slice(0, 5)
    .map((el) => {
      const slot = el.dataset.slot ? `[data-slot=${el.dataset.slot}]` : "";
      const right = Math.round(el.getBoundingClientRect().right);
      return `${el.tagName.toLowerCase()}${slot} .${[...el.classList].slice(0, 4).join(".")} → ${right}px`;
    });
  await expect({
    scrollWidth: document.documentElement.scrollWidth,
    deepest,
  }).toEqual({ scrollWidth: limit, deepest: [] });
}
