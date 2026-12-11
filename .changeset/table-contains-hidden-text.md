---
"@galarap/ui": patch
---

`Table`'s scroll container is now `position: relative`. A visually hidden header — `sr-only` is `position: absolute` — used to escape the container's clip and widen the whole page on a phone; `DataTable`'s actions column was enough to push a 320px page out to 463px.
