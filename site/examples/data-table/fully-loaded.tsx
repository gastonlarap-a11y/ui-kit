import { Badge, DataTable, type DataTableColumn } from "@galarap/ui";

interface Element {
  position: number;
  name: string;
  weight: number;
  symbol: string;
  state: "solid" | "gas";
}

const ELEMENTS: Element[] = [
  { position: 1, name: "Hydrogen", weight: 1.0079, symbol: "H", state: "gas" },
  { position: 2, name: "Helium", weight: 4.0026, symbol: "He", state: "gas" },
  { position: 3, name: "Lithium", weight: 6.941, symbol: "Li", state: "solid" },
  {
    position: 4,
    name: "Beryllium",
    weight: 9.0122,
    symbol: "Be",
    state: "solid",
  },
  { position: 5, name: "Boron", weight: 10.811, symbol: "B", state: "solid" },
  { position: 6, name: "Carbon", weight: 12.0107, symbol: "C", state: "solid" },
  { position: 7, name: "Nitrogen", weight: 14.0067, symbol: "N", state: "gas" },
  { position: 8, name: "Oxygen", weight: 15.9994, symbol: "O", state: "gas" },
  { position: 9, name: "Fluorine", weight: 18.9984, symbol: "F", state: "gas" },
  { position: 10, name: "Neon", weight: 20.1797, symbol: "Ne", state: "gas" },
  {
    position: 11,
    name: "Sodium",
    weight: 22.9897,
    symbol: "Na",
    state: "solid",
  },
  {
    position: 12,
    name: "Magnesium",
    weight: 24.305,
    symbol: "Mg",
    state: "solid",
  },
];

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

export function DataTableFullyLoadedExample() {
  return (
    <DataTable
      paginationLabel="All elements pages"
      caption="The first twelve chemical elements"
      data={ELEMENTS}
      columns={columns}
      getRowId={(element: Element) => element.position}
      defaultPageSize={5}
      searchable
      selectable
      pageSizeOptions={[5, 10, 25]}
    />
  );
}
