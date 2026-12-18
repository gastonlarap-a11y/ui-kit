import {
  Timeline,
  TimelineDescription,
  TimelineItem,
  TimelineTime,
  TimelineTitle,
} from "@galarap/ui";

export function TimelineExample() {
  return (
    <Timeline className="w-full max-w-md">
      <TimelineItem tone="success">
        <TimelineTitle>Invoice paid</TimelineTitle>
        <TimelineDescription>Visa ending in 4242.</TimelineDescription>
        <TimelineTime dateTime="2026-03-02T10:14">2 March, 10:14</TimelineTime>
      </TimelineItem>
      <TimelineItem>
        <TimelineTitle>Reminder sent</TimelineTitle>
        <TimelineTime dateTime="2026-03-01T09:00">1 March, 09:00</TimelineTime>
      </TimelineItem>
      <TimelineItem>
        <TimelineTitle>Invoice created</TimelineTitle>
        <TimelineDescription>By Grace Hopper.</TimelineDescription>
        <TimelineTime dateTime="2026-02-24T16:30">
          24 February, 16:30
        </TimelineTime>
      </TimelineItem>
    </Timeline>
  );
}
