import { useState } from "react";
import {
  Button,
  CommandMenu,
  type CommandMenuGroup,
  type CommandMenuProps,
  Kbd,
  KbdGroup,
} from "@galarap/ui";
import { SearchGlyph } from "../../glyphs.js";

function commands(onRun: (label: string) => void): CommandMenuGroup[] {
  const command = (id: string, label: string, extra = {}) => ({
    id,
    label,
    onSelect: () => onRun(label),
    ...extra,
  });
  return [
    {
      label: "Navigation",
      items: [
        command("home", "Go to Home"),
        command("projects", "Go to Projects"),
        command("settings", "Settings", {
          keywords: ["preferences", "account"],
        }),
      ],
    },
    {
      label: "Actions",
      items: [
        command("new-project", "New project", { shortcut: ["⌘", "N"] }),
        command("invite", "Invite people"),
        command("theme", "Switch to dark theme", { keywords: ["appearance"] }),
        command("billing", "Open billing", { disabled: true }),
      ],
    },
  ];
}

/**
 * Opened from a visible button as well as ⌘K / Ctrl+K — a shortcut nobody can discover
 * is not a feature. The last command run is printed below.
 */
function Example(props: Partial<CommandMenuProps>) {
  const [open, setOpen] = useState(props.defaultOpen ?? false);
  const [last, setLast] = useState("nothing yet");
  return (
    <div className="flex flex-col items-start gap-3">
      <Button
        variant="outline"
        onClick={() => setOpen(true)}
        className="w-64 justify-start text-fg-muted"
      >
        <SearchGlyph className="size-4" />
        Search…
        <KbdGroup aria-hidden className="ms-auto">
          <Kbd>⌘</Kbd>
          <Kbd>K</Kbd>
        </KbdGroup>
      </Button>
      <p
        className="text-(length:--ui-text-sm) text-fg-muted"
        data-testid="last"
      >
        Last command: <span className="text-fg">{last}</span>
      </p>
      <CommandMenu
        {...props}
        groups={commands(setLast)}
        open={open}
        onOpenChange={setOpen}
      />
    </div>
  );
}

export function CommandMenuExample() {
  return <Example />;
}
