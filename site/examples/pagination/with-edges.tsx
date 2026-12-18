import { Pagination } from "@galarap/ui";
import { useState } from "react";

export function PaginationWithEdgesExample() {
  const [page, setPage] = useState(5);
  return (
    <Pagination
      label="Results pages"
      pageCount={10}
      page={page}
      onPageChange={setPage}
      showEdges
    />
  );
}
