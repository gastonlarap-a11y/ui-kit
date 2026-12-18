import { Field, FieldLabel, OtpField } from "@galarap/ui";

export function OtpFieldExample() {
  return (
    <Field name="code">
      <FieldLabel>Verification code</FieldLabel>
      <OtpField length={6} />
    </Field>
  );
}
