import { Pagination } from "@galarap/ui";
import { useState } from "react";

export function PaginationManyPagesExample() {
  const [page, setPage] = useState(20);
  return (
    <Pagination
      label="Archive pages"
      pageCount={42}
      page={page}
      onPageChange={setPage}
    />
  );
}
