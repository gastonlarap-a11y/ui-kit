/* Side-effect CSS imports are resolved by Vite, not by TypeScript. */
declare module "*.css";

/* `?raw` imports a file's text through Vite: the templates show their own source. */
declare module "*?raw" {
  const source: string;
  export default source;
}
