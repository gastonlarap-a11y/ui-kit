import {
  Accordion,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "@galarap/ui";

export function AccordionExample() {
  return (
    <Accordion className="max-w-md">
      <AccordionItem value="billing">
        <AccordionTrigger>How is billing calculated?</AccordionTrigger>
        <AccordionPanel>
          Per seat, charged monthly on the day you subscribed.
        </AccordionPanel>
      </AccordionItem>
      <AccordionItem value="cancel">
        <AccordionTrigger>Can I cancel at any time?</AccordionTrigger>
        <AccordionPanel>
          Yes. Your plan stays active until the end of the period.
        </AccordionPanel>
      </AccordionItem>
    </Accordion>
  );
}
