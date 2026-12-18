import { DatePicker } from "@galarap/ui";

export function DatePickerExample() {
  return (
    <div className="flex flex-col items-start gap-1.5">
      <span id="due-date-label" className="text-sm font-medium text-fg">
        Due date
      </span>
      <DatePicker aria-labelledby="due-date-label" className="w-56" />
    </div>
  );
}
