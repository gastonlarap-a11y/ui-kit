import {
  Button,
  Field,
  FieldLabel,
  Input,
  Popover,
  PopoverContent,
  PopoverTitle,
  PopoverTrigger,
} from "@galarap/ui";

export function PopoverWithFormExample() {
  return (
    <Popover>
      <PopoverTrigger render={<Button variant="outline">Invite</Button>} />
      <PopoverContent>
        <PopoverTitle>Invite a teammate</PopoverTitle>
        <Field name="email">
          <FieldLabel>Email</FieldLabel>
          <Input type="email" placeholder="you@company.com" />
        </Field>
        <Button size="sm">Send invite</Button>
      </PopoverContent>
    </Popover>
  );
}
