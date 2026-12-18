import { Button, ToastProvider, useToast } from "@galarap/ui";

/** `useToast` only works below a `ToastProvider`, so the trigger lives in its own component. */
function SaveButton() {
  const toast = useToast();

  return (
    <Button
      onClick={() =>
        toast.add({
          title: "Project saved",
          description: "All changes are live.",
        })
      }
    >
      Save project
    </Button>
  );
}

export function ToastExample() {
  return (
    <ToastProvider>
      <SaveButton />
    </ToastProvider>
  );
}
