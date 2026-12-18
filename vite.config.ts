import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";

import { highlight, kitApi } from "./site/build/plugins.js";

/**
 * Only used by the development surfaces: the docs site in `site/`, Storybook and the
 * Vitest browser runs. The published package is built by tsup, not by Vite.
 */
export default defineConfig({
  plugins: [
    tailwindcss(),
    react(),
    highlight(),
    kitApi(fileURLToPath(new URL(".", import.meta.url))),
  ],
  resolve: {
    /* The docs site in `site/` imports from `@galarap/ui`, exactly as an
       application would, so the code shown for copying is the code that runs. Only the
       bare name is aliased: `@galarap/ui/tokens.css` keeps resolving normally. */
    alias: [
      {
        find: /^@galarap\/ui$/,
        replacement: fileURLToPath(new URL("./src/index.ts", import.meta.url)),
      },
    ],
  },
});
