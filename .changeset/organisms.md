---
"@galarap/ui": minor
---

A new layer of ready-made organisms, each with the behaviour in a headless hook you can keep if you rebuild the markup:

- `AppShell` — a sidebar of navigation beside a sticky header and the page. On desktop the sidebar collapses to a rail of icons whose labels become tooltips; below `md` it opens as a drawer. ⌘B / Ctrl+B toggles it, except while typing in a field. Controlled or uncontrolled; persisting the state is left to the application. The behaviour is `useAppShell`.
- `CommandMenu` — a ⌘K / Ctrl+K palette: a `Dialog` around Base UI's `Autocomplete` rendered inline. Filters by label and keyword, ignoring case and accents; the first match is highlighted, Enter runs it and the menu closes. The behaviour is `useCommandMenu`, and the filter is `filterCommandGroups`.
- `PageHeader` — breadcrumb, `h1`, description and actions; the actions drop below the title when the header itself runs out of width.
- `EmptyState` — icon, heading at the level you choose, description and actions, for a list or page with nothing in it yet.

New tokens: `--ui-text-2xl` (with its line height and letter spacing) for a page title, and `--ui-sidebar-width` / `--ui-sidebar-width-collapsed`.
