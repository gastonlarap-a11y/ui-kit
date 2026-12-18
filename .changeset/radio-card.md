---
"@galarap/ui": minor
---

Adds `RadioCard`: a `Radio` drawn as a card.

```tsx
<RadioGroup
  name="theme"
  defaultValue="system"
  className="grid gap-3 sm:grid-cols-3"
>
  <RadioCard value="light">Light</RadioCard>
  <RadioCard value="dark">Dark</RadioCard>
  <RadioCard value="system">
    <span>System</span>
    <span className="text-fg-muted">Follows your device.</span>
  </RadioCard>
</RadioGroup>
```

For a choice between a few options that each deserve a sentence: a plan, a theme, where the data lives. The card is a `<label>` around its radio, so the whole card is the target and what it holds names the radio; the selected card wears the accent on its border, and a disabled one fades with its radio. It goes in a `RadioGroup` like any `Radio` and takes the same props; the group's `className` lays the cards out.

The kit's own Settings template drew this by hand. It lives in `radio.tsx`, next to `Radio`, and adds no dependency between components.
