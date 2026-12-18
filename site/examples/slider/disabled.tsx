import { Slider } from "@galarap/ui";

export function SliderDisabledExample() {
  return (
    <div className="w-full max-w-72">
      <Slider label="Volume" defaultValue={40} disabled />
    </div>
  );
}
