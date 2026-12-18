import { Badge, DataTable, type DataTableColumn } from "@galarap/ui";

interface Element {
  position: number;
  name: string;
  weight: number;
  symbol: string;
  state: "solid" | "gas";
}

/**
 * Declared once outside the component. A fresh array literal on every render would
 * re-sort and re-filter on every render — the one thing `useDataTable` asks of you.
 */
const columns: DataTableColumn<Element>[] = [
  { id: "position", header: "No.", accessor: (e) => e.position, align: "end" },
  { id: "name", header: "Name", accessor: (e) => e.name },
  { id: "weight", header: "Weight", accessor: (e) => e.weight, align: "end" },
  {
    id: "symbol",
    header: "Symbol",
    accessor: (e) => e.symbol,
    sortable: false,
  },
  {
    id: "state",
    header: "State",
    accessor: (e) => e.state,
    cell: (e) => (
      <Badge variant={e.state === "gas" ? "accent" : "neutral"}>
        {e.state}
      </Badge>
    ),
  },
];

export function DataTableEmptyExample() {
  return (
    <DataTable
      paginationLabel="Empty table pages"
      caption="The first twelve chemical elements"
      data={[]}
      columns={columns}
      getRowId={(element: Element) => element.position}
      defaultPageSize={5}
      emptyMessage="No elements match this filter yet."
    />
  );
}
