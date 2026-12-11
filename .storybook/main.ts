import type { StorybookConfig } from "@storybook/react-vite";

/**
 * No `typescript` block: Storybook 11 extracts props on the server
 * (`features.docgenServer`, on by default) and ignores `reactDocgen` and
 * `reactDocgenTypescriptOptions` entirely. It reads the types through the TypeScript 6
 * compiler API — the `typescript` shim — and already reports `Button`'s `variant` and
 * `size` unions without the inherited HTML attributes, and Base UI's props (`open`,
 * `onOpenChange`, ...) on the wrappers. Checked in `storybook-static/services/core/docgen/`
 * after `npm run build-storybook`.
 */
const config: StorybookConfig = {
  stories: ["../src/**/*.stories.@(ts|tsx)", "../src/**/*.mdx"],
  addons: [
    "@storybook/addon-a11y",
    "@storybook/addon-vitest",
    "@storybook/addon-docs",
  ],
  framework: {
    name: "@storybook/react-vite",
    options: {},
  },
  docs: {
    /**
     * The sidebar lists one documentation page per component instead of every
     * individual story. This is a reference you consult after installing the package,
     * not a workbench for building it — the stories are still reachable, and they all
     * appear inline on each component's page anyway.
     */
    docsMode: true,
  },
  /* Guides before the component reference, and Getting started first among them — it is
     where someone who just installed the package lands. Storybook 11 moved this out of
     the preview's `parameters.options.storySort`. */
  storySorts: [
    {
      order: [
        "Guides",
        ["Getting started", "Tokens", "Sizing", "Direction", "Host"],
        "Atoms",
        "Molecules",
        "Organisms",
        "Templates",
      ],
    },
  ],
};

export default config;
