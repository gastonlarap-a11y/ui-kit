---
"@galarap/ui": patch
---

`AvatarGroup` no longer pushes its first avatar 8px outside the group under `dir="rtl"`. Tailwind v4 compiles `space-x-*` to logical margins, so the overlap already mirrored on its own and the extra `rtl:space-x-reverse` moved the negative margin to the wrong edge.
