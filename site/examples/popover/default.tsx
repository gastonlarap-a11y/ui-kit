import {
  Button,
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "@galarap/ui";

export function PopoverExample() {
  return (
    <Popover>
      <PopoverTrigger render={<Button variant="outline">Share</Button>} />
      <PopoverContent>
        <PopoverTitle>Share this project</PopoverTitle>
        <PopoverDescription>
          Anyone with the link can view it.
        </PopoverDescription>
      </PopoverContent>
    </Popover>
  );
}
