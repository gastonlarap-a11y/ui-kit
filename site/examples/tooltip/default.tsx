import { Button, Tooltip, TooltipContent, TooltipTrigger } from "@galarap/ui";

export function TooltipExample() {
  return (
    <Tooltip>
      <TooltipTrigger render={<Button variant="ghost">Archive</Button>} />
      <TooltipContent>Moves the project out of your active list</TooltipContent>
    </Tooltip>
  );
}
