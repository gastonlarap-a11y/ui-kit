import { Field, FieldLabel, OtpField } from "@galarap/ui";

export function OtpFieldGroupedExample() {
  return (
    <Field name="code">
      <FieldLabel>Verification code</FieldLabel>
      <OtpField length={6} separatorAfter={[2]} />
    </Field>
  );
}
