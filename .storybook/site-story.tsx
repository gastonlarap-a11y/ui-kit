import { expect, waitFor, within } from "storybook/test";

import { App } from "../site/app.js";
import { MemoryRouter } from "../site/lib/router.js";

/** The docs site at one address, as a story: the real `App` over a router with no URL. */
export function SitePage({ path }: { path: string }) {
  return (
    <MemoryRouter key={path} initial={path}>
      <App />
    </MemoryRouter>
  );
}

/**
 * Waits until the page has its heading and nothing on it is still loading, so the axe
 * audit that follows sees the page a reader sees and not its placeholders.
 */
export async function pageIsReady({
  canvasElement,
}: {
  canvasElement: HTMLElement;
}) {
  const canvas = within(canvasElement);
  // A page may still be downloading: its own module, or the Spanish of the reference.
  const [title] = await canvas.findAllByRole(
    "heading",
    { level: 1 },
    { timeout: 5000 },
  );
  await expect(title).toBeVisible();
  await waitFor(
    async () => {
      // `data-pending` marks the site's own placeholders and `data-failed` what its
      // error boundary drew; an example may well render a skeleton or an alert itself.
      await expect(
        canvasElement.querySelectorAll("[data-pending], [data-failed]"),
      ).toHaveLength(0);
    },
    { timeout: 5000 },
  );
  // What measures itself does so a frame after it is shown: a scroll area learns that
  // it overflows, and only then lets the keyboard reach it. The audit is of the page
  // after that, in every engine, and not of the frame before it.
  await new Promise<void>((resolve) => {
    requestAnimationFrame(() => requestAnimationFrame(() => resolve()));
  });
  // Counted once everything has loaded: an example that brings an `h1` of its own would
  // give the page two, and finding the title before the example arrives would miss it.
  await expect(canvas.getAllByRole("heading", { level: 1 })).toHaveLength(1);
}
