import { Toggle, ToggleGroup } from "@galarap/ui";

export function ToggleGroupExample() {
  return (
    <ToggleGroup aria-label="Text alignment" defaultValue={["left"]}>
      <Toggle value="left" aria-label="Align left">
        ⌫
      </Toggle>
      <Toggle value="center" aria-label="Align center">
        ⌦
      </Toggle>
      <Toggle value="right" aria-label="Align right">
        ⌧
      </Toggle>
    </ToggleGroup>
  );
}
