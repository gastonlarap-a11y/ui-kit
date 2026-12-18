import { Button, DatePicker } from "@galarap/ui";
import { useState, type FormEvent } from "react";

export function DatePickerInAFormExample() {
  const [sent, setSent] = useState<string | null>(null);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const starts = new FormData(event.currentTarget).get("starts");
    setSent(typeof starts === "string" && starts !== "" ? starts : null);
  }

  return (
    <form onSubmit={submit} className="flex flex-col items-start gap-3">
      <div className="flex flex-col items-start gap-1.5">
        <span id="starts-label" className="text-sm font-medium text-fg">
          Starts on
        </span>
        <DatePicker
          aria-labelledby="starts-label"
          name="starts"
          defaultValue="2026-03-16"
          min="2026-03-01"
          className="w-56"
        />
      </div>
      <Button type="submit">Save</Button>
      <p role="status" className="text-sm text-fg-muted">
        {sent ? (
          <>
            The form sent <code>starts={sent}</code>
          </>
        ) : (
          "Nothing sent yet."
        )}
      </p>
    </form>
  );
}
