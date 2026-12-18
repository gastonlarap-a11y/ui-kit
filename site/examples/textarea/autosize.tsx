import { Textarea } from "@galarap/ui";

export function TextareaAutosizeExample() {
  return (
    <label className="flex max-w-sm flex-col gap-1.5">
      <span className="text-sm font-medium text-fg">Release summary</span>
      <Textarea autosize placeholder="Grows as you type" />
    </label>
  );
}
