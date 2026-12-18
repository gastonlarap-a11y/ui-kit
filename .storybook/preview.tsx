import type { Decorator, Preview } from "@storybook/react-vite";
import { useEffect, type ReactNode } from "react";

import { configure } from "storybook/test";

import "./storybook.css";

/* How long `waitFor` and `findBy…` keep trying before they fail: five seconds, not the
   library's one. A wait that passes is no slower, and one that fails says so four seconds
   later. The first run of the three engines on a CI runner (4 cores, the suite eight
   times slower than on a workstation) found a `Drawer` and the `CommandMenu` still in
   `data-ending-style` a second after Escape, in WebKit: the frame that ends their exit
   had not been painted yet. On a workstation they are gone in 16 ms. */
configure({ asyncUtilTimeout: 5000 });

/**
 * Theme attributes go on `<html>`, not on a wrapper element, because portalled
 * content (dialogs, popovers) is attached to `document.body` and would otherwise
 * render outside the themed subtree.
 *
 * `dir` goes there for the same reason, and gets the same caveat: a portalled popup
 * inherits the document's direction, not the one of the subtree its trigger sits in.
 */
function ThemedCanvas({
  theme,
  scheme,
  direction,
  fullscreen,
  children,
}: {
  theme: string;
  scheme: string;
  direction: string;
  /** A template is a whole page: no padding around it, and the full viewport height. */
  fullscreen: boolean;
  children: ReactNode;
}) {
  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute("data-theme", theme);
    root.setAttribute("dir", direction);
    root.classList.toggle("dark", scheme === "dark");
  }, [theme, scheme, direction]);

  return (
    <div
      className={
        fullscreen
          ? "min-h-dvh bg-canvas text-fg"
          : "min-h-24 bg-canvas p-6 text-fg"
      }
    >
      {children}
    </div>
  );
}

const withTheme: Decorator = (Story, context) => (
  <ThemedCanvas
    theme={String(context.globals.theme)}
    scheme={String(context.globals.scheme)}
    direction={String(context.globals.direction)}
    fullscreen={context.parameters.layout === "fullscreen"}
  >
    <Story />
  </ThemedCanvas>
);

const preview: Preview = {
  globalTypes: {
    theme: {
      description: "Brand palette",
      toolbar: {
        title: "Theme",
        icon: "paintbrush",
        items: [
          { value: "blue", title: "Blue" },
          { value: "green", title: "Green" },
          { value: "purple", title: "Purple" },
        ],
        dynamicTitle: true,
      },
    },
    scheme: {
      description: "Color scheme",
      toolbar: {
        title: "Scheme",
        icon: "circlehollow",
        items: [
          { value: "light", title: "Light" },
          { value: "dark", title: "Dark" },
        ],
        dynamicTitle: true,
      },
    },
    direction: {
      description: "Writing direction",
      toolbar: {
        title: "Direction",
        icon: "transfer",
        items: [
          { value: "ltr", title: "Left to right" },
          { value: "rtl", title: "Right to left" },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: {
    theme: "blue",
    scheme: "light",
    direction: "ltr",
  },
  parameters: {
    controls: { expanded: true },
    /**
     * Any axe violation fails the Vitest run rather than just showing a warning.
     *
     * The tag list is pinned rather than left to axe's default so the standard the kit
     * claims to meet is written down and cannot drift with an axe-core bump. It is a
     * superset of what ran before: `best-practice` is kept so nothing that used to be
     * caught stops being caught, and `wcag22aa` is what pulls in WCAG 2.2.
     *
     * `target-size` (SC 2.5.8, 24x24 CSS px) has to be enabled by hand: it is the only
     * WCAG 2.2 rule axe-core 4.14 ships and it is off by default, so selecting the tag
     * alone would silently check nothing. AAA rules stay out — `color-contrast-enhanced`
     * would demand 7:1 and the kit targets AA.
     */
    a11y: {
      test: "error",
      options: {
        runOnly: {
          type: "tag",
          values: [
            "wcag2a",
            "wcag2aa",
            "wcag21a",
            "wcag21aa",
            "wcag22aa",
            "best-practice",
          ],
        },
        rules: { "target-size": { enabled: true } },
      },
      /**
       * The suite runs in WebKit too, and there Base UI gives the focus guards around
       * a popup `role="button"` and drops their `aria-hidden`: VoiceOver's cursor only
       * raises `focus` on such an element in that engine, and the focus trap depends on
       * it (`FocusGuard` in `@base-ui/react/utils`). They are nameless on purpose, so
       * `aria-command-name` would report them in every story that ends with a popup
       * open. The rule keeps its own selector and skips those guards alone; Chromium and
       * Firefox never give them a role, so there it checks exactly what it did.
       */
      config: {
        rules: [
          {
            id: "aria-command-name",
            selector:
              ':is([role="link"], [role="button"], [role="menuitem"]):not([data-base-ui-focus-guard])',
          },
        ],
      },
    },
  },
  decorators: [withTheme],
};

export default preview;
