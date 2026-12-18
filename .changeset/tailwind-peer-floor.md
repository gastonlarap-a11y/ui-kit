---
"@galarap/ui": patch
---

The `tailwindcss` peer is `^4.3.0` instead of `^4.0.0`, which is what the components have needed for a while: `scrollbar-thin` and `scrollbar-thumb-*` arrived in 4.3.0, `inset-e-*` in 4.2.0 and `wrap-break-word` in 4.1.0. On an older 4.x those classes emitted nothing and said nothing — a dialog's scrollbar went back to the system's and a dismiss button lost its place. Nothing changes for an application on 4.3 or newer, nor for one that imports the precompiled `styles.css`.
