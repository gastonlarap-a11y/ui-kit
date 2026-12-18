import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxContent,
  ComboboxItem,
  Field,
  FieldLabel,
} from "@galarap/ui";

interface Fruit {
  value: string;
  label: string;
}

const FRUITS: Fruit[] = [
  { value: "apple", label: "Apple" },
  { value: "apricot", label: "Apricot" },
  { value: "banana", label: "Banana" },
  { value: "blackberry", label: "Blackberry" },
  { value: "cherry", label: "Cherry" },
  { value: "grape", label: "Grape" },
];

export function ComboboxMultipleExample() {
  return (
    <div className="w-full max-w-72">
      <Field name="fruits">
        <FieldLabel>Choose fruits</FieldLabel>
        <Combobox items={FRUITS} multiple>
          <ComboboxChips<Fruit> placeholder="e.g. Apple">
            {(value) =>
              value.map((fruit) => (
                <ComboboxChip
                  key={fruit.value}
                  removeLabel={`Remove ${fruit.label}`}
                >
                  {fruit.label}
                </ComboboxChip>
              ))
            }
          </ComboboxChips>
          <ComboboxContent empty="No fruits found.">
            {(fruit: Fruit) => (
              <ComboboxItem key={fruit.value} value={fruit}>
                {fruit.label}
              </ComboboxItem>
            )}
          </ComboboxContent>
        </Combobox>
      </Field>
    </div>
  );
}
