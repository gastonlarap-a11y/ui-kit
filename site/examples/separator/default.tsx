import { Separator } from "@galarap/ui";

export function SeparatorExample() {
  return (
    <div className="flex max-w-sm flex-col gap-3 text-sm text-fg">
      <span>Project settings</span>
      <Separator />
      <span>Danger zone</span>
    </div>
  );
}
