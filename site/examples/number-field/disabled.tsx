import { Field, FieldLabel, NumberField } from "@galarap/ui";

export function NumberFieldDisabledExample() {
  return (
    <Field className="max-w-3xs" name="seats" disabled>
      <FieldLabel>Seats</FieldLabel>
      <NumberField defaultValue={5} />
    </Field>
  );
}
