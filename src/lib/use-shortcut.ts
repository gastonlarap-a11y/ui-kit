"use client";

import { useEffect } from "react";

export interface ShortcutOptions {
  /**
   * Skip the shortcut while focus is in a text field. On for a letter the field itself
   * uses — ⌘B is bold — and off for one that should work from anywhere, like ⌘K.
   */
  ignoreWhileTyping: boolean;
}

/**
 * Runs `handler` on ⌘ + `key` on macOS and Ctrl + `key` elsewhere — both are accepted
 * everywhere, so a reader on either keyboard gets the shortcut. With Alt or Shift held it
 * is a different shortcut and is left alone. `key: false` registers nothing.
 *
 * Internal: the shell and the command menu share it, and neither exports it.
 */
export function useShortcut(
  key: string | false,
  handler: () => void,
  { ignoreWhileTyping }: ShortcutOptions,
) {
  useEffect(() => {
    if (key === false) return;
    const wanted = key.toLowerCase();

    function onKeyDown(event: KeyboardEvent) {
      if (!(event.metaKey || event.ctrlKey) || event.altKey || event.shiftKey) {
        return;
      }
      if (event.key.toLowerCase() !== wanted) return;
      if (ignoreWhileTyping && isEditable(event.target)) return;
      event.preventDefault();
      handler();
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [key, handler, ignoreWhileTyping]);
}

function isEditable(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  return (
    target.isContentEditable ||
    target.closest("input, textarea, select, [contenteditable='true']") !== null
  );
}
