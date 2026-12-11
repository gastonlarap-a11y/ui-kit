---
"@galarap/ui": patch
---

Raise the floor of the three runtime dependencies: `@base-ui/react` to `^1.9.0`,
`tailwind-merge` to `^3.7.3` and `tailwind-variants` to `^4.1.0`.

Nothing a consumer writes changes. `tailwind-variants` 4 compiles its class merging in
and no longer lists `tailwind-merge` or `tailwindcss` as peers; `cn()` still uses
`tailwind-merge` directly, which is why it stays a dependency. The emitted JavaScript is
byte-identical. The emitted declarations of the seven `*Variants` exports
(`alertVariants`, `badgeVariants`, `buttonVariants`, …) now type each variant's class
string as `string` instead of its literal value, which no consumer could have relied on
without depending on the exact classes.
