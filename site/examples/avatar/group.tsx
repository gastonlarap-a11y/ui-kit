import { Avatar, AvatarFallback, AvatarGroup } from "@galarap/ui";

const MEMBERS = ["AL", "BK", "CM", "DR", "EF", "GH"];

export function AvatarGroupExample() {
  return (
    <AvatarGroup max={4} aria-label="Project members">
      {MEMBERS.map((initials) => (
        <Avatar key={initials}>
          <AvatarFallback>{initials}</AvatarFallback>
        </Avatar>
      ))}
    </AvatarGroup>
  );
}
