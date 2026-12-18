import type { StorybookConfig } from "@storybook/react-vite";

/**
 * Storybook is this repository's test bench, not its documentation: every story is an
 * interaction test and an axe audit that `npm run test` runs in Chromium, and
 * `npm run storybook` is where one is watched and debugged. The documentation is the
 * site in `site/`, and nothing here is published.
 */
const config: StorybookConfig = {
  stories: ["../src/**/*.stories.@(ts|tsx)"],
  addons: ["@storybook/addon-a11y", "@storybook/addon-vitest"],
  framework: {
    name: "@storybook/react-vite",
    options: {},
  },
  features: {
    /* The canvas takes its colours from the theme the toolbar sets on `<html>`; a
       background picker on top of that paints a page no token describes. */
    backgrounds: false,
  },
  /* The guides that measure the whole kit first, then the components, then the pages
     built from them. Storybook 11 moved this out of the preview's
     `parameters.options.storySort`. */
  storySorts: [
    {
      order: [
        "Guides",
        ["Tokens", "Sizing", "Direction", "Host", "Focus", "States", "Look"],
        "Atoms",
        "Molecules",
        "Organisms",
        "Templates",
        "Site",
      ],
    },
  ],
};

export default config;
