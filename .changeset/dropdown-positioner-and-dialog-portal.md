---
"@galarap/ui": minor
---

Two more parts become reachable from outside:

- `DropdownMenuContent` takes `positionerProps`, as `ContextMenuContent` does since 0.8.0. Its `anchor`, with `open` controlled on `DropdownMenu` and no trigger, opens the menu at a point; with `modal={false}` on `DropdownMenu` that is a context menu that leaves the page scrollable and clickable, which the kit's `ContextMenu` — modal by Base UI's design — cannot be. `side`, `align`, the offsets and `collisionAvoidance` pass through; `className` is merged with the kit's `z-50`.
- `DialogContent` takes `portalProps`. Its `container` renders the dialog into an element other than `<body>`, so a dialog declared in a part of the document stays there and stacks among its neighbours.
