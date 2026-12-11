"use client";

import { useCallback } from "react";

import { useControllableState } from "./use-controllable-state.js";
import { useShortcut } from "./use-shortcut.js";

export interface CommandMenuCommand {
  /** Stable identity, used as the React key. */
  id: string;
  /** What the reader sees and searches. */
  label: string;
  /** Other words that should find it: "preferences" for Settings. */
  keywords?: readonly string[];
  /** Keys shown beside it, for a command that has its own shortcut: `["⌘", "N"]`. */
  shortcut?: readonly string[];
  disabled?: boolean;
  /** Runs the command. The menu closes afterwards. */
  onSelect: () => void;
}

export interface CommandMenuGroup {
  /** The group's heading. */
  label: string;
  items: readonly CommandMenuCommand[];
}

export interface UseCommandMenuOptions {
  /** Controlled: whether the menu is open. */
  open?: boolean;
  /** Uncontrolled starting value of `open`. Defaults to `false`. */
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /**
   * The letter that, with ⌘ on macOS or Ctrl elsewhere, opens and closes the menu.
   * Defaults to `"k"`; `false` registers no shortcut. It works while typing in a field
   * too — that is the point of a command menu.
   */
  shortcut?: string | false;
}

export interface CommandMenuInstance {
  open: boolean;
  setOpen: (open: boolean) => void;
  toggle: () => void;
  /** Runs a command and closes the menu, in that order. */
  run: (command: CommandMenuCommand) => void;
}

/**
 * The behaviour of `CommandMenu`, with no markup: the open state, the ⌘K shortcut, and
 * running a command. Pair it with `filterCommandGroups` to build a palette of your own.
 *
 * @example
 * const menu = useCommandMenu();
 * <button onClick={() => menu.setOpen(true)}>Search</button>
 */
export function useCommandMenu({
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  shortcut = "k",
}: UseCommandMenuOptions = {}): CommandMenuInstance {
  const [open, setOpen] = useControllableState({
    value: openProp,
    defaultValue: defaultOpen,
    onChange: onOpenChange,
  });

  const toggle = useCallback(() => setOpen(!open), [open, setOpen]);
  useShortcut(shortcut, toggle, { ignoreWhileTyping: false });

  const run = useCallback(
    (command: CommandMenuCommand) => {
      if (command.disabled) return;
      command.onSelect();
      setOpen(false);
    },
    [setOpen],
  );

  return { open, setOpen, toggle, run };
}

/**
 * The groups whose commands match `query`, by label or keyword, ignoring case and
 * accents. Empty groups are dropped, so no heading stands over nothing.
 *
 * @example
 * filterCommandGroups(groups, "sett") // → the group holding "Settings"
 */
export function filterCommandGroups(
  groups: readonly CommandMenuGroup[],
  query: string,
): CommandMenuGroup[] {
  const needle = normalize(query.trim());
  if (needle === "") return groups.map((group) => ({ ...group }));

  return groups
    .map((group) => ({
      ...group,
      items: group.items.filter((command) =>
        [command.label, ...(command.keywords ?? [])].some((text) =>
          normalize(text).includes(needle),
        ),
      ),
    }))
    .filter((group) => group.items.length > 0);
}

function normalize(text: string): string {
  return text
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase();
}
