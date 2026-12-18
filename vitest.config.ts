import { storybookTest } from "@storybook/addon-vitest/vitest-plugin";
import { playwright } from "@vitest/browser-playwright";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig, mergeConfig } from "vitest/config";

import viteConfig from "./vite.config.js";

const dirname = path.dirname(fileURLToPath(import.meta.url));

export default mergeConfig(
  viteConfig,
  defineConfig({
    test: {
      /* Three engines at once, each worker driving a browser page of its own: with a
         worker per core the pages starve one another, a popup's transition overruns
         the second a story waits for it, and a run fails somewhere different each
         time (3 of 14 full runs, measured on 18 cores). Half the cores leaves a core
         to each page; 8 of 8 runs passed, in the same minute. */
      maxWorkers: "50%",
      /* A story's budget, twice the browser mode's default of 15 s. The stories that
         walk a whole category of the docs site at 320 px take 4 s on a workstation and
         took 11 to 15.5 s on the CI runner, where Firefox crossed the default twice. */
      testTimeout: 30_000,
      projects: [
        {
          extends: true,
          plugins: [
            storybookTest({ configDir: path.join(dirname, ".storybook") }),
          ],
          test: {
            name: "storybook",
            browser: {
              enabled: true,
              provider: playwright({}),
              headless: true,
              instances: [
                { browser: "chromium" },
                { browser: "firefox" },
                { browser: "webkit" },
              ],
            },
          },
        },
      ],
    },
  }),
);
