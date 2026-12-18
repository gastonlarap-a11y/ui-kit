import { Pagination } from "@galarap/ui";
import { useState } from "react";

export function PaginationCompactExample() {
  const [page, setPage] = useState(3);
  return (
    <div className="w-64 rounded-(--ui-radius-lg) border border-border bg-surface p-2">
      <Pagination
        label="Compact pages"
        pageCount={12}
        page={page}
        onPageChange={setPage}
        compact
        showEdges
      />
    </div>
  );
}
