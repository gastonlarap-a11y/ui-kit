import {
  Button,
  createToastManager,
  ToastAction,
  ToastClose,
  ToastContent,
  ToastDescription,
  ToastProvider,
  ToastRoot,
  ToastTitle,
  ToastViewport,
  useToast,
} from "@galarap/ui";

/**
 * Raised from outside React. A store or a request helper holds a manager made once with
 * `createToastManager()`; the provider is handed the same manager.
 */
const outsideReact = createToastManager();

/** A product's own toast, drawn from the kit's parts. */
function OwnStack() {
  const { toasts } = useToast();

  return (
    <ToastViewport className="start-4 inset-e-auto w-96">
      {toasts.map((toast) => (
        <ToastRoot key={toast.id} toast={toast} className="border-s-4">
          <ToastContent>
            <ToastTitle />
            <ToastDescription
              data-base-ui-swipe-ignore=""
              className="select-text"
            />
            <ToastAction onClick={() => outsideReact.close(toast.id)}>
              Undo
            </ToastAction>
            <ToastClose />
          </ToastContent>
        </ToastRoot>
      ))}
    </ToastViewport>
  );
}

export function ToastBuiltFromPartsExample() {
  return (
    <ToastProvider toastManager={outsideReact} viewport={false}>
      <Button
        onClick={() =>
          outsideReact.add({
            title: "Branch deleted",
            description: "feature/login was removed from origin.",
          })
        }
      >
        Delete branch
      </Button>
      <OwnStack />
    </ToastProvider>
  );
}
