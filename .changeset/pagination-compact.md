---
"@galarap/ui": minor
---

`Pagination` takes a `compact` prop for containers too narrow for the page numbers — a card, a sidebar, a phone with `showEdges`. It replaces the numbers with a "Page 2 of 10" status between the arrows, which keep working exactly as before. It is a prop rather than a breakpoint because what runs out is the container's width, which a viewport query cannot see.
