import {
  Button,
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@galarap/ui";

export function TooltipNoDelayExample() {
  return (
    <TooltipProvider delay={0}>
      <Tooltip>
        <TooltipTrigger render={<Button variant="ghost">Duplicate</Button>} />
        <TooltipContent>Creates a copy in the same workspace</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
