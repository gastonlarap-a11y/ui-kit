import { Toggle, ToggleGroup } from "@galarap/ui";

export function ToggleGroupMultipleExample() {
  return (
    <ToggleGroup aria-label="Formatting" multiple defaultValue={["bold"]}>
      <Toggle value="bold" aria-label="Bold">
        B
      </Toggle>
      <Toggle value="italic" aria-label="Italic">
        I
      </Toggle>
      <Toggle value="underline" aria-label="Underline">
        U
      </Toggle>
    </ToggleGroup>
  );
}
