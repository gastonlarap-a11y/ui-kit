---
"@galarap/ui": minor
---

`EmptyState` can be a status screen: `EmptyStateIcon` takes a `tone`, and `EmptyStateTitle` takes `level={1}`.

```tsx
<EmptyState>
  <EmptyStateIcon tone="danger">
    <UnpluggedGlyph />
  </EmptyStateIcon>
  <EmptyStateTitle level={1}>Could not reach the server</EmptyStateTitle>
  <EmptyStateDescription>
    Check the address and try again.
  </EmptyStateDescription>
  <EmptyStateActions>
    <Button>Try again</Button>
  </EmptyStateActions>
</EmptyState>
```

- `tone` is `neutral` (the default, and what the disc always was), `accent`, `success`, `warning` or `danger`. It tints the disc and keeps the page's ink for the glyph, the way a soft `Badge` does. Never the only cue: the title says it in words. `emptyStateIconVariants` and `EmptyStateIconProps` are exported.
- `level` accepted `2`, `3` and `4`. A state that is the whole page — "could not connect", "not found", "all set" — has nothing else to carry the `h1`, so `1` is now allowed.
