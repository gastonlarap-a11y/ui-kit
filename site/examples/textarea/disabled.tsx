import { Textarea } from "@galarap/ui";

export function TextareaDisabledExample() {
  return (
    <label className="flex max-w-sm flex-col gap-1.5">
      <span className="text-sm font-medium text-fg">Release summary</span>
      <Textarea placeholder="What changed?" rows={4} disabled />
    </label>
  );
}
