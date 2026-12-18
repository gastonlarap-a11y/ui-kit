import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@galarap/ui";

export function TableWideTableScrollsFromTheKeyboardExample() {
  return (
    <div className="max-w-sm">
      <Table
        className="min-w-[40rem]"
        containerProps={{
          tabIndex: 0,
          role: "region",
          "aria-label": "Quarterly revenue",
        }}
      >
        <TableCaption>Quarterly revenue by region</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>Region</TableHead>
            <TableHead>Q1</TableHead>
            <TableHead>Q2</TableHead>
            <TableHead>Q3</TableHead>
            <TableHead>Q4</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell>Europe</TableCell>
            <TableCell>€120,400</TableCell>
            <TableCell>€131,900</TableCell>
            <TableCell>€128,300</TableCell>
            <TableCell>€144,700</TableCell>
          </TableRow>
          <TableRow>
            <TableCell>Americas</TableCell>
            <TableCell>€98,200</TableCell>
            <TableCell>€104,600</TableCell>
            <TableCell>€111,000</TableCell>
            <TableCell>€119,800</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </div>
  );
}
