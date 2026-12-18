import {
  Badge,
  DescriptionList,
  DescriptionListDetails,
  DescriptionListItem,
  DescriptionListTerm,
} from "@galarap/ui";

export function DescriptionListExample() {
  return (
    <DescriptionList className="w-full max-w-xl">
      <DescriptionListItem>
        <DescriptionListTerm>Customer</DescriptionListTerm>
        <DescriptionListDetails>Ada Lovelace</DescriptionListDetails>
      </DescriptionListItem>
      <DescriptionListItem>
        <DescriptionListTerm>Email</DescriptionListTerm>
        <DescriptionListDetails>ada@example.com</DescriptionListDetails>
      </DescriptionListItem>
      <DescriptionListItem>
        <DescriptionListTerm>Plan</DescriptionListTerm>
        <DescriptionListDetails>
          <Badge variant="accent">Pro</Badge>
        </DescriptionListDetails>
      </DescriptionListItem>
      <DescriptionListItem>
        <DescriptionListTerm>Billing address</DescriptionListTerm>
        <DescriptionListDetails>
          12 St James&apos;s Square
          <br />
          London SW1Y 4JH
        </DescriptionListDetails>
      </DescriptionListItem>
    </DescriptionList>
  );
}
