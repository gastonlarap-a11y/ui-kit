import {
  Button,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogTitle,
  DialogTrigger,
} from "@galarap/ui";

export function DialogExample() {
  return (
    <Dialog>
      <DialogTrigger
        render={<Button variant="outline">Delete project</Button>}
      />
      <DialogContent>
        <DialogTitle>Delete project</DialogTitle>
        <DialogDescription>
          This permanently removes the project and every deployment attached to
          it.
        </DialogDescription>
        <DialogFooter>
          <DialogClose render={<Button variant="ghost">Cancel</Button>} />
          <DialogClose render={<Button variant="danger">Delete</Button>} />
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
