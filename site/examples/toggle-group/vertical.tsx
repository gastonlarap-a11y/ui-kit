import { Toggle, ToggleGroup } from "@galarap/ui";

export function ToggleGroupVerticalExample() {
  return (
    <ToggleGroup
      aria-label="Text alignment"
      orientation="vertical"
      defaultValue={["left"]}
    >
      <Toggle value="left" aria-label="Align left">
        ⌫
      </Toggle>
      <Toggle value="center" aria-label="Align center">
        ⌦
      </Toggle>
    </ToggleGroup>
  );
}
