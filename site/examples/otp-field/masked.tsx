import { Field, FieldLabel, OtpField } from "@galarap/ui";

export function OtpFieldMaskedExample() {
  return (
    <Field name="code">
      <FieldLabel>Verification code</FieldLabel>
      <OtpField length={4} mask />
    </Field>
  );
}
