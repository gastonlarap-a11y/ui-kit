import { Slider, SliderThumb } from "@galarap/ui";

export function SliderRangeExample() {
  return (
    <div className="w-full max-w-72">
      <Slider label="Price" defaultValue={[20, 80]} showValue>
        <SliderThumb index={0} aria-label="Minimum price" />
        <SliderThumb index={1} aria-label="Maximum price" />
      </Slider>
    </div>
  );
}
