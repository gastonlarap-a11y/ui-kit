import {
  Badge,
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@galarap/ui";

const invoices = [
  { id: "INV-003", amount: "€49.00", status: "Paid" },
  { id: "INV-002", amount: "€49.00", status: "Paid" },
  { id: "INV-001", amount: "€29.00", status: "Refunded" },
];

export function TableExample() {
  return (
    <Table className="max-w-lg">
      <TableCaption>Invoices from the last quarter</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead>Invoice</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Amount</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {invoices.map((invoice) => (
          <TableRow key={invoice.id}>
            <TableCell>{invoice.id}</TableCell>
            <TableCell>
              <Badge
                variant={invoice.status === "Paid" ? "success" : "neutral"}
              >
                {invoice.status}
              </Badge>
            </TableCell>
            <TableCell>{invoice.amount}</TableCell>
          </TableRow>
        ))}
      </TableBody>
      <TableFooter>
        <TableRow>
          <TableCell>Total</TableCell>
          <TableCell />
          <TableCell>€127.00</TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  );
}
