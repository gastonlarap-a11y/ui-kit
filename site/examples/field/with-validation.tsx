import { Field, FieldError, FieldLabel, Input } from "@galarap/ui";

export function FieldWithValidationExample() {
  return (
    <Field className="max-w-sm" name="email" validationMode="onChange">
      <FieldLabel>Work email</FieldLabel>
      <Input type="email" required placeholder="you@company.com" />
      <FieldError match="valueMissing">
        An email address is required.
      </FieldError>
    </Field>
  );
}
