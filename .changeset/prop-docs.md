---
"@galarap/ui": patch
---

**Variant props are described where an editor shows them.** `variant`, `size`, `tone` and `appearance` came from a mapped `VariantProps<…>` type, which carries no documentation, so hovering `<Button size>` said nothing. Each is now restated on its component's props with a JSDoc comment: `Alert`, `Badge`, `Button`, `DialogContent`, `Input`, `SelectTrigger`, `Spinner`, `StatChange`, `Textarea`, `TimelineItem` and `Toggle`. The types are the same.

`Table`'s description moved from its props to the component, where it belongs: the docs site was showing a sub-part's sentence as the summary of the page.
