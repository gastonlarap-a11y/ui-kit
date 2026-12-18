import {
  Accordion,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "@galarap/ui";

export function AccordionSingleExample() {
  return (
    <Accordion multiple={false} className="max-w-md">
      <AccordionItem value="one">
        <AccordionTrigger>First section</AccordionTrigger>
        <AccordionPanel>Opening another one closes this.</AccordionPanel>
      </AccordionItem>
      <AccordionItem value="two">
        <AccordionTrigger>Second section</AccordionTrigger>
        <AccordionPanel>And this closes the first.</AccordionPanel>
      </AccordionItem>
    </Accordion>
  );
}
