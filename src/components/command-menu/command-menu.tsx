"use client";

import { Autocomplete as BaseAutocomplete } from "@base-ui/react/autocomplete";
import { useMemo, useState } from "react";

import { SearchIcon } from "../../lib/icons.js";
import {
  emptyClasses,
  groupLabelClasses,
  itemClasses,
} from "../../lib/popup-classes.js";
import { cn } from "../../lib/cn.js";
import {
  filterCommandGroups,
  useCommandMenu,
  type CommandMenuCommand,
  type CommandMenuGroup,
  type UseCommandMenuOptions,
} from "../../lib/use-command-menu.js";
import { Dialog, DialogContent, DialogTitle } from "../dialog/dialog.js";
import { Kbd, KbdGroup } from "../kbd/kbd.js";

export interface CommandMenuProps extends UseCommandMenuOptions {
  /** The commands, in groups. Each group's `label` is its heading. */
  groups: readonly CommandMenuGroup[];
  /** The dialog's accessible name. Defaults to `"Command menu"`. */
  label?: string;
  /** The search field's accessible name. Defaults to `"Search commands"`. */
  inputLabel?: string;
  /** Defaults to `"Type a command or search…"`. */
  placeholder?: string;
  /** Shown when nothing matches. Defaults to `"No results."`. */
  empty?: string;
  className?: string;
}

/**
 * A palette of everything the application can do, opened with ⌘K / Ctrl+K from anywhere.
 * Type to filter by label or keyword; the arrow keys move, Enter runs, Escape closes.
 *
 * It is a `Dialog` around Base UI's `Autocomplete` rendered inline, so the list keeps the
 * listbox semantics and the keyboard model of the kit's other typeaheads. The first match
 * is always highlighted, so typing and pressing Enter runs it.
 *
 * Mount it once, near the root. Open it from a visible button too — a shortcut nobody
 * can discover is not a feature: pass `open` and `onOpenChange`, or call
 * `useCommandMenu` and render your own.
 *
 * @example
 * const groups = [
 *   {
 *     label: "Navigation",
 *     items: [{ id: "settings", label: "Settings", onSelect: () => router.push("/settings") }],
 *   },
 * ];
 *
 * <CommandMenu groups={groups} />
 */
export function CommandMenu({
  groups,
  label = "Command menu",
  inputLabel = "Search commands",
  placeholder = "Type a command or search…",
  empty = "No results.",
  className,
  ...options
}: CommandMenuProps) {
  const menu = useCommandMenu(options);
  const [query, setQuery] = useState("");
  const filtered = useMemo(
    () => filterCommandGroups(groups, query),
    [groups, query],
  );

  return (
    <Dialog
      open={menu.open}
      onOpenChange={menu.setOpen}
      /* A reopened palette starts from the full list, not from the last search. Reset
         once the close has finished — whatever closed it, running a command included —
         so the list does not refill while it fades out. */
      onOpenChangeComplete={(open) => {
        if (!open) setQuery("");
      }}
    >
      <DialogContent
        data-slot="command-menu"
        size="lg"
        className={cn("gap-0 overflow-hidden p-0", className)}
      >
        <DialogTitle className="sr-only">{label}</DialogTitle>
        <BaseAutocomplete.Root
          inline
          open
          items={filtered}
          filter={null}
          value={query}
          onValueChange={setQuery}
          itemToStringValue={(command: CommandMenuCommand) => command.label}
          autoHighlight="always"
        >
          <div
            data-slot="command-menu-search"
            className="flex items-center gap-2 border-b-(length:--ui-border-width) border-border px-4"
          >
            <SearchIcon className="size-(--ui-icon-size) shrink-0 text-fg-muted" />
            <BaseAutocomplete.Input
              data-slot="command-menu-input"
              aria-label={inputLabel}
              placeholder={placeholder}
              className="h-12 min-w-0 flex-1 bg-transparent text-(length:--ui-text-sm)/(--ui-text-sm--line-height) text-fg outline-none placeholder:text-fg-muted"
            />
          </div>
          <BaseAutocomplete.Empty
            data-slot="command-menu-empty"
            className={cn(emptyClasses, "empty:hidden")}
          >
            {empty}
          </BaseAutocomplete.Empty>
          <BaseAutocomplete.List
            data-slot="command-menu-list"
            className="max-h-[min(22rem,60dvh)] scroll-py-2 scrollbar-thin scrollbar-thumb-border-strong scrollbar-track-transparent overflow-y-auto p-2 empty:hidden"
          >
            {(group: CommandMenuGroup) => (
              <BaseAutocomplete.Group
                key={group.label}
                items={group.items}
                data-slot="command-menu-group"
                className="not-last:mb-2"
              >
                <BaseAutocomplete.GroupLabel
                  data-slot="command-menu-group-label"
                  className={groupLabelClasses}
                >
                  {group.label}
                </BaseAutocomplete.GroupLabel>
                <BaseAutocomplete.Collection>
                  {(command: CommandMenuCommand) => (
                    <BaseAutocomplete.Item
                      key={command.id}
                      value={command}
                      disabled={command.disabled}
                      data-slot="command-menu-item"
                      className={cn(itemClasses, "h-(--ui-control-height-md)")}
                      onClick={() => menu.run(command)}
                    >
                      <span className="min-w-0 flex-1 truncate">
                        {command.label}
                      </span>
                      {command.shortcut ? (
                        /* Hidden from the item's name: the shortcut is a hint for
                           sighted keyboard users, not part of what the command is. */
                        <KbdGroup aria-hidden className="ms-auto">
                          {command.shortcut.map((key) => (
                            <Kbd key={key}>{key}</Kbd>
                          ))}
                        </KbdGroup>
                      ) : null}
                    </BaseAutocomplete.Item>
                  )}
                </BaseAutocomplete.Collection>
              </BaseAutocomplete.Group>
            )}
          </BaseAutocomplete.List>
        </BaseAutocomplete.Root>
      </DialogContent>
    </Dialog>
  );
}
