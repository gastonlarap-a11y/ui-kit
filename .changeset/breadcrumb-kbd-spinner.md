---
"@galarap/ui": minor
---

Three small atoms:

- `Breadcrumb` with `BreadcrumbList`, `Item`, `Link`, `Page`, `Separator` and `Ellipsis` — a named `<nav>` around an ordered list. `BreadcrumbPage` carries `aria-current="page"`, the separator is hidden from assistive tech and mirrors in right-to-left documents, and `BreadcrumbLink` takes `render` for your router's link.
- `Kbd` and `KbdGroup` — keys and shortcuts, in the host's typeface rather than the browser's monospace.
- `Spinner` — an indeterminate `role="status"` with a `label` (default `"Loading"`), three sizes and the colour of the text around it. Under reduced motion it slows down rather than stopping.
