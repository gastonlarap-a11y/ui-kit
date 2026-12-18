import { Field, FieldDescription, FieldLabel, Input } from "@galarap/ui";

export function FieldExample() {
  return (
    <Field className="max-w-sm" name="email">
      <FieldLabel>Work email</FieldLabel>
      <Input type="email" placeholder="you@company.com" />
      <FieldDescription>
        We only use this to send billing receipts.
      </FieldDescription>
    </Field>
  );
}
