import {
  Button,
  Field,
  FieldError,
  FieldLabel,
  Form,
  Input,
} from "@galarap/ui";

export function FormExample() {
  return (
    <Form className="max-w-sm">
      <Field name="email">
        <FieldLabel>Work email</FieldLabel>
        <Input type="email" required placeholder="you@company.com" />
        <FieldError match="valueMissing">
          An email address is required.
        </FieldError>
      </Field>
      <Button type="submit" className="self-start">
        Subscribe
      </Button>
    </Form>
  );
}
