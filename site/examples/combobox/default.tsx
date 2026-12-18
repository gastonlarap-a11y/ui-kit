import {
  Combobox,
  ComboboxContent,
  ComboboxInput,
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

export function ComboboxExample() {
  return (
    <div className="w-full max-w-64">
      <Field name="fruit">
        <FieldLabel>Choose a fruit</FieldLabel>
        <Combobox items={FRUITS}>
          <ComboboxInput placeholder="e.g. Apple" />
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
