import {
  Button,
  EmptyState,
  EmptyStateActions,
  EmptyStateDescription,
  EmptyStateIcon,
  EmptyStateTitle,
} from "@galarap/ui";

/** A stand-in glyph: the kit ships no icon set, so an example draws its own. */
function UnpluggedGlyph() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 22v-5M9 8V2M15 8V2M18 8v3a6 6 0 0 1-9.5 4.9M6 8h8M3 3l18 18" />
    </svg>
  );
}

export function EmptyStateStatusScreenExample() {
  return (
    <EmptyState>
      <EmptyStateIcon tone="danger">
        <UnpluggedGlyph />
      </EmptyStateIcon>
      {/* In an application this is the page, so the title is its `h1`: `level={1}`. */}
      <EmptyStateTitle level={3}>Could not reach the server</EmptyStateTitle>
      <EmptyStateDescription>
        The address in the settings did not answer. Check it and try again.
      </EmptyStateDescription>
      <EmptyStateActions>
        <Button>Try again</Button>
        <Button variant="link">Open the settings</Button>
      </EmptyStateActions>
    </EmptyState>
  );
}
