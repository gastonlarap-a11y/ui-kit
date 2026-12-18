import { useState } from "react";
import { Button, ConfirmProvider, useConfirm } from "@galarap/ui";

/** Reports what the promise resolved to, which is the whole contract. */
function DeleteButton() {
  const confirm = useConfirm();
  const [outcome, setOutcome] = useState<string>("nothing yet");

  async function askThenAct() {
    const confirmed = await confirm({
      title: "Delete this project?",
      description: "Every deployment and environment variable goes with it.",
      confirmLabel: "Delete project",
      cancelLabel: "Keep it",
    });
    setOutcome(confirmed ? "confirmed" : "declined");
  }

  return (
    <div className="flex flex-col items-start gap-3">
      {/* `void` because an onClick handler must not return a promise — this is the
          shape a consumer writes too. */}
      <Button variant="danger" onClick={() => void askThenAct()}>
        Delete project
      </Button>
      <p className="text-sm text-fg-muted">
        Outcome: <span data-testid="outcome">{outcome}</span>
      </p>
    </div>
  );
}

export function ConfirmProviderExample() {
  return (
    <ConfirmProvider>
      <DeleteButton />
    </ConfirmProvider>
  );
}
