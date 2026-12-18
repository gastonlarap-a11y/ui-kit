---
"@galarap/ui": minor
---

`TabsList` gains `variant="segmented"`: a segmented control.

```tsx
<Tabs defaultValue="list">
  <TabsList variant="segmented" aria-label="View">
    <TabsTab value="list">List</TabsTab>
    <TabsTab value="board">Board</TabsTab>
  </TabsList>
  <TabsPanel value="list">…</TabsPanel>
  <TabsPanel value="board">…</TabsPanel>
</Tabs>
```

For two or three short views of the same thing, where the underlined row reads as the sections of a page. The list is a box exactly as tall as an `md` control, so it sits in a row with a button or a field, and the selected tab is filled with the accent — the fill a pressed `Toggle` wears. A raised neutral pill, the usual drawing, sits at about 1.1:1 against its box and would not meet SC 1.4.11.

The tabs take no prop: they ask the list (`data-variant` on `tabs-list`). `underline` stays the default, so no existing list changes. `TabsListProps` is exported.
