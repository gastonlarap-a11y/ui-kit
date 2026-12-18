import { Avatar, AvatarFallback, AvatarImage } from "@galarap/ui";

export function AvatarExample() {
  return (
    <Avatar>
      <AvatarImage src="https://example.invalid/ada.jpg" />
      <AvatarFallback>AL</AvatarFallback>
    </Avatar>
  );
}
