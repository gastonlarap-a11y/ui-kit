import {
  PreviewCard,
  PreviewCardContent,
  PreviewCardTrigger,
} from "@galarap/ui";

export function PreviewCardExample() {
  return (
    <p className="max-w-80 text-(length:--ui-text-sm)/(--ui-text-sm--line-height) text-fg-muted">
      The first published algorithm is usually credited to{" "}
      <PreviewCard>
        <PreviewCardTrigger href="#ada-lovelace">
          Ada Lovelace
        </PreviewCardTrigger>
        <PreviewCardContent>
          <p className="font-medium text-fg">Ada Lovelace</p>
          <p className="text-(length:--ui-text-sm)/(--ui-text-sm--line-height) text-fg-muted">
            Mathematician. Her notes on the Analytical Engine include a method
            for computing Bernoulli numbers.
          </p>
        </PreviewCardContent>
      </PreviewCard>
      , in 1843.
    </p>
  );
}
