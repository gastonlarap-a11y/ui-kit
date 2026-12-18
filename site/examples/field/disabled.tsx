import { Field, FieldDescription, FieldLabel, Input } from "@galarap/ui";

export function FieldDisabledExample() {
  return (
    <Field className="max-w-sm" name="email" disabled>
      <FieldLabel>Work email</FieldLabel>
      <Input type="email" placeholder="you@company.com" />
      <FieldDescription>
        Managed by your workspace administrator.
      </FieldDescription>
    </Field>
  );
}
