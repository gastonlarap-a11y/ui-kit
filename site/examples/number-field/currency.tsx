import { Field, FieldDescription, FieldLabel, NumberField } from "@galarap/ui";

export function NumberFieldCurrencyExample() {
  return (
    <Field className="max-w-3xs" name="budget">
      <FieldLabel>Monthly budget</FieldLabel>
      <NumberField
        defaultValue={49}
        min={0}
        format={{ style: "currency", currency: "EUR" }}
      />
      <FieldDescription>Charged on the first of each month.</FieldDescription>
    </Field>
  );
}
