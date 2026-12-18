---
"@galarap/ui": minor
---

Every colour is declared once, as `light-dark()`, and the kit can follow the system with no script. **Read this before updating if your page declares `color-scheme: light dark`, or supports a browser older than May 2024.**

`tokens.css` wrote each colour twice, in six brand × scheme blocks, and `class="dark"` chose between them. Each colour is now one `light-dark(light, dark)` and the browser picks the side from the element's `color-scheme`, which is all `class="dark"` sets. Every one of the 168 values resolves to the colour it resolved to before, in the three brands and both schemes — compared in Chromium, Firefox and WebKit.

What is new:

- **`class="light"`** opts a subtree into the light scheme, inside a dark page too. Before, nothing could.
- **The kit follows the system when the page asks for it**: `html { color-scheme: light dark; }`, and no class. It changes with the system, with no script and no flash before the first paint. `class="dark"` or `class="light"` on `<html>` outranks it — written on `html` or on `:root`, before the kit's import or after — which is how a reader's own choice is applied.
- A value that points at a scheme token is declared once. `--ui-control-shadow: var(--ui-shadow-sm)` on `:root` is enough; it no longer needs `:root, .dark`.

What changes for an application that is already using the kit:

- **A page that already declared both schemes now goes dark with the system.** If your stylesheet has `color-scheme: light dark` on the root, or your HTML has `<meta name="color-scheme" content="light dark">`, and you never added `class="dark"`, the kit drew light on a dark system — beside native scrollbars and form controls that were already dark. It now follows them. To keep it light, put `class="light"` on `<html>`. A page that declares neither stays light, as before.
- **A colour restated on `:root` alone now holds in both schemes**, where a nested `.dark` used to take the kit's dark value back. To give it two values write `--ui-accent: light-dark(…, …)`; a `.dark { --ui-accent: … }` block of your own still works as it did.
- **The browser floor is Chrome 123, Firefox 120 and Safari 17.5** (`light-dark()`, in every engine since May 2024). Tailwind does not lower it, so the precompiled `styles.css` carries it too. In an older browser the colours do not resolve.
