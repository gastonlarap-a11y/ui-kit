import {
  Field,
  FieldLabel,
  Fieldset,
  FieldsetLegend,
  Input,
} from "@galarap/ui";

export function FieldsetExample() {
  return (
    <Fieldset className="max-w-sm">
      <FieldsetLegend>Billing address</FieldsetLegend>
      <Field name="street">
        <FieldLabel>Street</FieldLabel>
        <Input placeholder="Calle Falsa 123" />
      </Field>
      <Field name="city">
        <FieldLabel>City</FieldLabel>
        <Input placeholder="Santiago" />
      </Field>
    </Fieldset>
  );
}
