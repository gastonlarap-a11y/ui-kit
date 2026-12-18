import { Kbd, KbdGroup } from "@galarap/ui";

export function KbdShortcutExample() {
  return (
    <p className="flex items-center gap-2 text-(length:--ui-text-sm)/(--ui-text-sm--line-height) text-fg-muted">
      Search with
      <KbdGroup>
        <Kbd aria-label="Command">⌘</Kbd>
        <Kbd>K</Kbd>
      </KbdGroup>
    </p>
  );
}
