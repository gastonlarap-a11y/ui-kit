import { Progress } from "@galarap/ui";

export function ProgressIndeterminateExample() {
  return (
    <div className="max-w-sm">
      <Progress label="Deploying" value={null} />
    </div>
  );
}
