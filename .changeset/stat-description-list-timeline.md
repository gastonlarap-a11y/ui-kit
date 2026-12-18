---
"@galarap/ui": minor
---

Three new components, for the pages that show one record or one account. None wraps Base UI or holds state, so all three render on the server.

- `Stat` — a number that matters with what it measures and how it moved: `StatLabel`, `StatValue`, `StatChange` and `StatDescription`. `StatChange` takes `trend` for the arrow and `tone` for the colour, because up is not always good.
- `DescriptionList` — the facts about a record as a real `<dl>`: `DescriptionListItem`, `DescriptionListTerm` and `DescriptionListDetails`, side by side from `sm` up or always stacked with `orientation="vertical"`.
- `Timeline` — what happened to a record, in order, as an `<ol>`: `TimelineItem` draws its marker (a dot, or a glyph in a `tone`) and the line to the next item; `TimelineTitle`, `TimelineDescription` and `TimelineTime` go inside.

`success` as text on `surface` and `canvas` joins the pairs `Guides/Tokens` measures: 4.5:1 or more in all six combinations.
