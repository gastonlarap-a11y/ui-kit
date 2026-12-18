import { Slider } from "@galarap/ui";

export function SliderWithValueExample() {
  return (
    <div className="w-full max-w-72">
      <Slider label="Volume" defaultValue={40} showValue />
    </div>
  );
}
