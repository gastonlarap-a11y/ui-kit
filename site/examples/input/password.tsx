import { Field, FieldDescription, FieldLabel, Input } from "@galarap/ui";

export function InputPasswordExample() {
  return (
    <Field name="password" className="max-w-sm">
      <FieldLabel>Password</FieldLabel>
      <Input type="password" revealable autoComplete="new-password" />
      <FieldDescription>At least twelve characters.</FieldDescription>
    </Field>
  );
}
