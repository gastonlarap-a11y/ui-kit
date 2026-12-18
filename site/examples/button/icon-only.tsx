import { Button } from "@galarap/ui";

/** A stand-in glyph: the kit ships no icon set, so a story draws its own. */
function TrashGlyph() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-4"
      aria-hidden
    >
      <path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14" />
    </svg>
  );
}

export function ButtonIconOnlyExample() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      {(["sm", "md", "lg"] as const).map((step) => (
        <div key={step} className="flex items-center gap-2">
          <Button size={step}>Save</Button>
          <Button
            size={`icon-${step}`}
            variant="danger-ghost"
            aria-label={`Delete ${step}`}
          >
            <TrashGlyph />
          </Button>
        </div>
      ))}
    </div>
  );
}
