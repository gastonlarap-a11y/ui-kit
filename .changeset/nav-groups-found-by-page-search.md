---
"@galarap/ui": patch
---

A folded `AppShellNavGroup` keeps its items in the document as `hidden="until-found"`,
so the browser's find-in-page reads them and opens the group on a match (`onOpenChange`
is called, as for a press). Where the browser does not support it the items are simply
hidden, as before.

A query that looked for a folded item to be absent from the document now finds it:
ask whether it is visible instead.
