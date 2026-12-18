---
"@galarap/ui": minor
---

`Input` can show a password: `revealable`.

```tsx
<Input type="password" revealable autoComplete="current-password" />
```

On a `type="password"` field it adds a button at the end that shows what was typed and hides it again. The button is a toggle with one name — `"Show password"`, or what you pass as `revealLabel` — and `aria-pressed` says which way it is; a button renamed on every press is announced with the wrong state. It sits inside the field's box like the clear button, is the next tab stop after the field, and is disabled with it. The eye is drawn by the kit: no icon dependency.

Opt-in, and ignored on any other `type`, so no existing field changes. The kit's own sign-in, sign-up and reset-password templates drew this by hand.
