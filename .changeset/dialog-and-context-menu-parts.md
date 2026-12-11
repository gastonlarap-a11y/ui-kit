---
"@galarap/ui": minor
---

Two full-screen and floating parts become reachable from outside:

- `DialogContent` takes `backdropProps` and `viewportProps`, passed to the backdrop behind the dialog and to the viewport that places it. Their `className` is merged with the kit's, so `viewportProps={{ className: "place-items-start pt-24" }}` holds a dialog near the top instead of centring it, and a `data-*` attribute that must cover the whole window — a file drop target — can sit on the viewport.
- `ContextMenuContent` takes `positionerProps`. Its `anchor`, with `open` controlled on `ContextMenu`, opens the menu at a point instead of at the pointer — for the "…" button or keyboard shortcut that keeps a context menu's actions reachable without a right click. Its `className` is merged with the kit's `z-50`.
