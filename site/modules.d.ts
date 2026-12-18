/* Modules the Vite plugins in `site/build/plugins.ts` provide. */

declare module "*?highlight" {
  /** The file's text, as it is on disk. */
  export const code: string;
  /** The same text highlighted by Shiki, for both colour schemes. */
  export const html: string;
}

declare module "virtual:kit-api" {
  const api: import("./build/api.js").Api;
  export default api;
}
