---
"@galarap/ui": minor
---

Focus rings are visible again, toasts can be built from parts, and a tooltip can sit above a product's own layers.

- **Every focus ring was invisible.** `outline-none` sets Tailwind 4's `--tw-outline-style` to `none`, and `focus-visible:outline-2` draws with that style, so no control showed keyboard focus. Every focus width now comes with `outline-solid` under the same variant. The new `Guides/Focus` stories refuse a source that pairs them otherwise and tab through real controls reading the outline the browser draws.
- **Toast:** `createToastManager` raises toasts from outside React — hand the manager to `ToastProvider` as `toastManager`. Unlike Base UI's own, it keeps what is raised before any provider listens (start-up errors) and shows it once one mounts. `ToastProvider viewport={false}` leaves the stack to the caller, who renders `ToastViewport` (with `portalProps`) and builds each toast from `ToastRoot`, `ToastContent`, `ToastTitle`, `ToastDescription`, `ToastAction` and `ToastClose`. Each part merges its `className` with the kit's, and the provider's own stack is now drawn with the same parts.
- **Tooltip:** `TooltipContent` takes `positionerProps`, whose `className` is merged with the kit's `z-50`.
