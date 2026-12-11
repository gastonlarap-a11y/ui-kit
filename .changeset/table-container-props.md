---
"@galarap/ui": minor
---

`Table` takes `containerProps` for the scroll box around the table. A wide table with nothing focusable in its cells can now be one named tab stop — `containerProps={{ tabIndex: 0, role: "region", "aria-label": "…" }}` — since not every browser focuses scroll boxes on its own, and Safari does not. The box also draws the kit's focus ring when it has keyboard focus.
