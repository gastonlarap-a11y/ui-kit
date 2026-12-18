import { Slider } from "@galarap/ui";

export function SliderSteppedExample() {
  return (
    <div className="w-full max-w-72">
      <Slider
        label="Rating"
        defaultValue={3}
        min={0}
        max={5}
        step={1}
        showValue
      />
    </div>
  );
}
