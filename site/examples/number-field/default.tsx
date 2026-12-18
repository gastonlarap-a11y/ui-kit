import { Field, FieldLabel, NumberField } from "@galarap/ui";

export function NumberFieldExample() {
  return (
    <Field className="max-w-3xs" name="seats">
      <FieldLabel>Seats</FieldLabel>
      <NumberField defaultValue={1} min={1} max={20} />
    </Field>
  );
}
