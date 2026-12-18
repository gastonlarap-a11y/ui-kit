import { Progress } from "@galarap/ui";

export function ProgressExample() {
  return (
    <div className="max-w-sm">
      <Progress label="Uploading" value={62} showValue />
    </div>
  );
}
