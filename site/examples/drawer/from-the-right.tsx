import {
  Button,
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerTitle,
  DrawerTrigger,
} from "@galarap/ui";

export function DrawerFromTheRightExample() {
  return (
    <Drawer side="right">
      <DrawerTrigger render={<Button variant="outline">Details</Button>} />
      <DrawerContent>
        <DrawerTitle>Deployment details</DrawerTitle>
        <DrawerDescription>
          Built from `main` eight minutes ago.
        </DrawerDescription>
        <DrawerFooter>
          <DrawerClose render={<Button variant="ghost">Close</Button>} />
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}
