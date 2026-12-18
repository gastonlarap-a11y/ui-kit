import { RadioCard, RadioGroup } from "@galarap/ui";

export function RadioGroupCardsExample() {
  return (
    <RadioGroup
      name="storage"
      defaultValue="device"
      aria-label="Where your library lives"
      className="grid max-w-xl gap-3 sm:grid-cols-3"
    >
      <RadioCard value="device">
        <span>This device</span>
        <span className="text-fg-muted">Nothing leaves the computer.</span>
      </RadioCard>
      <RadioCard value="server">
        <span>Your server</span>
        <span className="text-fg-muted">Synced with an address you run.</span>
      </RadioCard>
      <RadioCard value="cloud" disabled>
        <span>Cloud</span>
        <span className="text-fg-muted">Not available on this plan.</span>
      </RadioCard>
    </RadioGroup>
  );
}
