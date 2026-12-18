import {
  Autocomplete,
  AutocompleteContent,
  AutocompleteInput,
  AutocompleteItem,
  Field,
  FieldLabel,
} from "@galarap/ui";

interface Tag {
  id: string;
  value: string;
}

const TAGS: Tag[] = [
  { id: "bug", value: "bug" },
  { id: "feature", value: "feature" },
  { id: "docs", value: "documentation" },
  { id: "perf", value: "performance" },
  { id: "a11y", value: "accessibility" },
];

export function AutocompleteExample() {
  return (
    <div className="w-full max-w-64">
      <Field name="tag">
        <FieldLabel>Search tags</FieldLabel>
        <Autocomplete items={TAGS}>
          <AutocompleteInput placeholder="e.g. feature" />
          <AutocompleteContent empty="No tags found.">
            {(tag: Tag) => (
              <AutocompleteItem key={tag.id} value={tag}>
                {tag.value}
              </AutocompleteItem>
            )}
          </AutocompleteContent>
        </Autocomplete>
      </Field>
    </div>
  );
}
