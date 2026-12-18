import {
  DescriptionList,
  DescriptionListDetails,
  DescriptionListItem,
  DescriptionListTerm,
} from "@galarap/ui";

export function DescriptionListVerticalExample() {
  return (
    <DescriptionList orientation="vertical" className="w-full max-w-xs">
      <DescriptionListItem>
        <DescriptionListTerm>Invoice</DescriptionListTerm>
        <DescriptionListDetails>#1042</DescriptionListDetails>
      </DescriptionListItem>
      <DescriptionListItem>
        <DescriptionListTerm>Due</DescriptionListTerm>
        <DescriptionListDetails>
          <time dateTime="2026-03-15">15 March 2026</time>
        </DescriptionListDetails>
      </DescriptionListItem>
      <DescriptionListItem>
        <DescriptionListTerm>Amount</DescriptionListTerm>
        <DescriptionListDetails className="tabular-nums">
          $120.00
        </DescriptionListDetails>
      </DescriptionListItem>
    </DescriptionList>
  );
}
