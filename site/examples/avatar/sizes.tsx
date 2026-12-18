import { Avatar, AvatarFallback } from "@galarap/ui";

export function AvatarSizesExample() {
  return (
    <div className="flex items-center gap-3">
      <Avatar className="size-8">
        <AvatarFallback className="text-xs">SM</AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarFallback>MD</AvatarFallback>
      </Avatar>
      <Avatar className="size-14">
        <AvatarFallback className="text-base">LG</AvatarFallback>
      </Avatar>
    </div>
  );
}
