import { useState } from "react";
import {
  Button,
  Field,
  FieldError,
  FieldLabel,
  Form,
  Input,
} from "@galarap/ui";

/**
 * The reason `Form` exists. `Field` validates what the browser can see; only the server
 * knows that an address is already taken. Clear the entry when the user edits, or the
 * message outlives the mistake.
 */
function ServerValidated() {
  const [errors, setErrors] = useState<Record<string, string>>({});

  return (
    <Form
      className="max-w-sm"
      errors={errors}
      onFormSubmit={(values) => {
        const email = String(values.email ?? "");
        setErrors(
          email === "taken@company.com"
            ? { email: "That address is already registered." }
            : {},
        );
      }}
    >
      <Field name="email">
        <FieldLabel>Work email</FieldLabel>
        <Input type="email" required defaultValue="taken@company.com" />
        <FieldError />
      </Field>
      <Button type="submit" className="self-start">
        Subscribe
      </Button>
    </Form>
  );
}

export function FormServerErrorsExample() {
  return <ServerValidated />;
}
