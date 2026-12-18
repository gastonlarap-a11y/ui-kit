import { Separator } from "@galarap/ui";

export function SeparatorVerticalExample() {
  return (
    <div className="flex h-6 items-center gap-3 text-sm text-fg">
      <span>Docs</span>
      <Separator orientation="vertical" />
      <span>Support</span>
      <Separator orientation="vertical" />
      <span>Status</span>
    </div>
  );
}
