import { Badge } from "@galarap/ui";

export function BadgeSoftExample() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Badge variant="accent" appearance="soft">
        Pro
      </Badge>
      <Badge variant="success" appearance="soft">
        Active
      </Badge>
      <Badge variant="warning" appearance="soft">
        Invited
      </Badge>
      <Badge variant="danger" appearance="soft">
        Suspended
      </Badge>
    </div>
  );
}
