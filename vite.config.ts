import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";

/**
 * Only used by the development surfaces (Storybook and the Vitest browser runs).
 * The published package is built by tsup, not by Vite.
 */
export default defineConfig({
  plugins: [tailwindcss(), react()],
  resolve: {
    /* The templates in `.storybook/templates/` import from `@galarap/ui`, exactly as an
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
