/// <reference types="vite/client" />

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, waitFor, within } from "storybook/test";

import {
  Accordion,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "../components/accordion/accordion.js";
import {
  Autocomplete,
  AutocompleteInput,
} from "../components/autocomplete/autocomplete.js";
import { Checkbox } from "../components/checkbox/checkbox.js";
import { Combobox, ComboboxInput } from "../components/combobox/combobox.js";
import { Field, FieldLabel } from "../components/field/field.js";
import { Input } from "../components/input/input.js";
import { NumberField } from "../components/number-field/number-field.js";
import { Radio, RadioGroup } from "../components/radio/radio.js";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
} from "../components/select/select.js";
import { Switch } from "../components/switch/switch.js";
import { Textarea } from "../components/textarea/textarea.js";

/**
 * A state the component styles is a state the element really carries.
 *
 * Twice a component styled a state on something that never has it. `Tabs` wrote
 * `data-selected:` where Base UI sets `data-active`, and the selected tab had no visible
 * state at all. `Accordion` wrote `data-panel-open:` on its chevron, while Base UI sets
 * that attribute on the trigger around it, so the chevron never turned. Neither fails a
 * type check, a lint rule or an axe audit: the class is valid, it just never matches.
 *
 * The static check below reads the sources and Base UI's own list of data attributes per
 * part. The two after it open, and invalidate, real controls and read what the browser
 * draws.
 */
const meta = {
  title: "Guides/States",
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const SOURCES = import.meta.glob<string>(
  ["../components/**/*.tsx", "!../**/*.stories.tsx"],
  { query: "?raw", import: "default", eager: true },
);

/** Base UI documents the data attributes of every part in a file of its own. */
const DOCUMENTED = import.meta.glob<string>(
  "../../node_modules/@base-ui/react/**/*DataAttributes.d.ts",
  { query: "?raw", import: "default", eager: true },
);

/** `AccordionTrigger` → the attributes Base UI sets on that part. */
const attributesByPart = new Map<string, Set<string>>();
for (const [file, source] of Object.entries(DOCUMENTED)) {
  const part = /([A-Za-z]+)DataAttributes\.d\.ts$/.exec(file)?.[1];
  if (!part) continue;
  const names = [...source.matchAll(/"(data-[a-z-]+)"/g)].map((m) => m[1]!);
  attributesByPart.set(part.toLowerCase(), new Set(names));
}

/**
 * The opening tags of a source file, each with its attributes. A scanner rather than one
 * regular expression: a tag's attributes hold braces, strings and arrow functions, and a
 * `>` inside any of them does not close the tag.
 */
function* openingTags(source: string) {
  const code = source.replace(/\/\*[\s\S]*?\*\//g, "");
  for (const match of code.matchAll(/<([A-Za-z][\w.]*)(?=[\s/>])/g)) {
    let depth = 0;
    let quote = "";
    let end = match.index + match[0].length;
    for (; end < code.length; end += 1) {
      const char = code[end]!;
      if (quote) {
        if (char === quote) quote = "";
      } else if (char === '"' || char === "'" || char === "`") quote = char;
      else if (char === "{") depth += 1;
      else if (char === "}") depth -= 1;
      else if (char === ">" && depth === 0) break;
    }
    yield { name: match[1]!, text: code.slice(match.index, end) };
  }
}

/**
 * Attributes a part carries that its file does not list. Base UI turns every key of a
 * part's state into a `data-*` attribute, and the list is written by hand, so it can lag.
 * An entry here is a measurement, not a waiver: the attribute was read off the rendered
 * element in Chromium, against the version named.
 */
const MEASURED: Record<string, readonly string[]> = {
  /* 1.9.0: a disabled `Collapsible` renders its trigger with `data-disabled`. */
  collapsibletrigger: ["data-disabled"],
};
for (const [part, attributes] of Object.entries(MEASURED)) {
  const known = attributesByPart.get(part) ?? new Set<string>();
  for (const attribute of attributes) known.add(attribute);
  attributesByPart.set(part, known);
}

/** `data-checked:` and `data-[orientation=vertical]:`, but not `group-data-…:`. */
const STATE_VARIANT = /(?<![\w-])data-(?:\[([a-z-]+)[^\]]*\]|([a-z-]+)):/g;

/**
 * The attributes Base UI sets on `BaseAccordion.Trigger`, or `undefined` for a tag that is
 * not one of its parts. `ContextMenu` and `Menubar` reuse `Menu`'s parts, so a part with no
 * file of its own is looked up there.
 */
function documentedFor(tag: string): Set<string> | undefined {
  const base = /^Base([A-Za-z]+)(?:\.([A-Za-z]+))?$/.exec(tag);
  if (!base) return undefined;
  const [, component = "", part = ""] = base;
  return (
    attributesByPart.get(`${component}${part}`.toLowerCase()) ??
    attributesByPart.get(`${component}${part || "Root"}`.toLowerCase()) ??
    attributesByPart.get(`menu${part}`.toLowerCase()) ??
    new Set()
  );
}

/**
 * Every `data-*:` variant in the kit's sources sits on an element that carries the
 * attribute: a Base UI part that documents it, or an element that sets it itself.
 */
export const EveryStyledStateIsCarried: Story = {
  render: () => <p>Reads the kit&apos;s sources; nothing to show.</p>,
  play: async () => {
    const orphans: string[] = [];
    let variants = 0;
    for (const [file, source] of Object.entries(SOURCES)) {
      for (const tag of openingTags(source)) {
        const documented = documentedFor(tag.name);
        for (const match of tag.text.matchAll(STATE_VARIANT)) {
          const attribute = `data-${match[1] ?? match[2]}`;
          variants += 1;
          const carried = documented
            ? documented.has(attribute)
            : new RegExp(`${attribute}(?=[=\\s}])`).test(tag.text);
          if (!carried) {
            orphans.push(`${file}: <${tag.name}> styles ${attribute}`);
          }
        }
      }
    }
    await expect(attributesByPart.size).toBeGreaterThan(100);
    await expect(variants).toBeGreaterThan(50);
    await expect(orphans).toEqual([]);
  },
};

/** The chevron of a disclosure says which way it is: closed points down, open points up. */
export const OpenIndicatorsTurn: Story = {
  render: () => (
    <div className="flex max-w-sm flex-col gap-6">
      <Accordion>
        <AccordionItem value="billing">
          <AccordionTrigger>How is billing calculated?</AccordionTrigger>
          <AccordionPanel>Per seat, charged monthly.</AccordionPanel>
        </AccordionItem>
      </Accordion>
      <Select defaultValue="pro">
        <SelectTrigger aria-label="Plan" />
        <SelectContent>
          <SelectItem value="free">Free</SelectItem>
          <SelectItem value="pro">Pro</SelectItem>
        </SelectContent>
      </Select>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const rotation = (trigger: HTMLElement) =>
      getComputedStyle(trigger.querySelector("svg")!).rotate;

    const accordion = canvas.getByRole("button", { name: /billing/ });
    await expect(rotation(accordion)).toBe("none");
    await userEvent.click(accordion);
    await waitFor(() => expect(rotation(accordion)).toBe("180deg"));

    const select = canvas.getByRole("combobox", { name: "Plan" });
    const selectIcon = () =>
      getComputedStyle(select.querySelector('[data-slot="select-icon"]')!)
        .rotate;
    await expect(selectIcon()).toBe("none");
    await userEvent.click(select);
    await waitFor(() => expect(selectIcon()).toBe("180deg"));
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(selectIcon()).toBe("none"));
  },
};

const FRUITS = ["Apple", "Banana"];

/**
 * One invalid `Field` around each form control. The control's own boundary turns to
 * `--ui-danger`: the label going red is not enough when the label is far from the box, or
 * when the control has no `FieldLabel` at all.
 */
export const InvalidIsVisibleOnEveryControl: Story = {
  render: () => (
    <div className="grid max-w-sm gap-4">
      <span data-testid="danger" className="border border-danger" />
      <Field invalid name="input">
        <FieldLabel>Input</FieldLabel>
        <Input />
      </Field>
      <Field invalid name="textarea">
        <FieldLabel>Textarea</FieldLabel>
        <Textarea />
      </Field>
      <Field invalid name="select">
        <FieldLabel>Select</FieldLabel>
        <Select>
          <SelectTrigger placeholder="Pick one" />
        </Select>
      </Field>
      <Field invalid name="number">
        <FieldLabel>Number</FieldLabel>
        <NumberField />
      </Field>
      <Field invalid name="combobox">
        <FieldLabel>Combobox</FieldLabel>
        <Combobox items={FRUITS}>
          <ComboboxInput />
        </Combobox>
      </Field>
      <Field invalid name="autocomplete">
        <FieldLabel>Autocomplete</FieldLabel>
        <Autocomplete items={FRUITS}>
          <AutocompleteInput />
        </Autocomplete>
      </Field>
      <Field invalid name="checkbox">
        <FieldLabel>
          <Checkbox /> Checkbox
        </FieldLabel>
      </Field>
      <Field invalid name="radio">
        <RadioGroup aria-label="Radio">
          <FieldLabel>
            <Radio value="one" /> Radio
          </FieldLabel>
        </RadioGroup>
      </Field>
      <Field invalid name="switch">
        <FieldLabel>
          <Switch /> Switch
        </FieldLabel>
      </Field>
      <Input aria-label="Standalone" aria-invalid />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const danger = getComputedStyle(
      canvas.getByTestId("danger"),
    ).borderTopColor;
    const border = (slot: string, index = 0) => {
      const box = canvasElement.querySelectorAll(`[data-slot="${slot}"]`)[
        index
      ];
      return box ? getComputedStyle(box).borderTopColor : `no ${slot}`;
    };

    await expect({
      input: border("input-wrapper"),
      textarea: border("textarea"),
      select: border("select-trigger"),
      number: border("number-field-group"),
      combobox: border("combobox-input-group"),
      autocomplete: border("autocomplete-input-group"),
      checkbox: border("checkbox"),
      radio: border("radio"),
      switch: border("switch"),
      standalone: border("input-wrapper", 1),
    }).toEqual({
      input: danger,
      textarea: danger,
      select: danger,
      number: danger,
      combobox: danger,
      autocomplete: danger,
      checkbox: danger,
      radio: danger,
      switch: danger,
      standalone: danger,
    });

    /* The textarea is a native element, not a Base UI control: the field still has to
       name it and mark it invalid for a screen reader. */
    const textarea = canvas.getByLabelText("Textarea");
    await expect(textarea).toHaveAttribute("aria-invalid", "true");
  },
};
