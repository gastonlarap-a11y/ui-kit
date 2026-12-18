import { ScrollArea } from "@galarap/ui";

const LINES = Array.from({ length: 30 }, (_, index) => `Log line ${index + 1}`);

export function ScrollAreaBothDirectionsExample() {
  return (
    <ScrollArea
      horizontal
      className="h-56 w-72 rounded-lg border border-border bg-surface"
    >
      <div className="flex w-[40rem] flex-col gap-1 p-4 text-sm text-fg">
        {LINES.map((line) => (
          <span key={line}>{line} — with enough text to overflow sideways</span>
        ))}
      </div>
    </ScrollArea>
  );
}
