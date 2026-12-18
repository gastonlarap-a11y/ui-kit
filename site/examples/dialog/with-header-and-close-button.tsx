import {
  Button,
  Dialog,
  DialogCloseButton,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@galarap/ui";

export function DialogWithHeaderAndCloseButtonExample() {
  return (
    <Dialog>
      <DialogTrigger
        render={<Button variant="outline">Keyboard shortcuts</Button>}
      />
      <DialogContent size="lg">
        <DialogCloseButton />
        <DialogHeader>
          <DialogTitle>Keyboard shortcuts</DialogTitle>
          <DialogDescription>
            Press these anywhere in the app. They work the same on every page.
          </DialogDescription>
        </DialogHeader>
        <dl className="grid grid-cols-[1fr_auto] gap-x-6 gap-y-2 text-(length:--ui-text-sm)/(--ui-text-sm--line-height)">
          <dt>Open the command menu</dt>
          <dd className="text-fg-muted">⌘ K</dd>
          <dt>Toggle the sidebar</dt>
          <dd className="text-fg-muted">⌘ B</dd>
        </dl>
      </DialogContent>
    </Dialog>
  );
}
