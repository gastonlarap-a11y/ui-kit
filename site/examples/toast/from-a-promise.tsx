import { Button, ToastProvider, useToast } from "@galarap/ui";

function PromiseButton() {
  const toast = useToast();

  return (
    <Button
      variant="outline"
      onClick={() =>
        void toast.promise(
          new Promise((resolve) => setTimeout(resolve, 1200)),
          {
            loading: { title: "Deploying…" },
            success: {
              title: "Deployed",
              description: "Live in every region.",
            },
            error: { title: "Deploy failed" },
          },
        )
      }
    >
      Deploy
    </Button>
  );
}

export function ToastFromAPromiseExample() {
  return (
    <ToastProvider>
      <PromiseButton />
    </ToastProvider>
  );
}
