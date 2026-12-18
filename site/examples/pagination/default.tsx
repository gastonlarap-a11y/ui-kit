import { Pagination } from "@galarap/ui";
import { useState } from "react";

export function PaginationExample() {
  const [page, setPage] = useState(1);
  return <Pagination pageCount={10} page={page} onPageChange={setPage} />;
}
