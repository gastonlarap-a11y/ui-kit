/// <reference types="vite/client" />

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, within } from "storybook/test";

import {
  Accordion,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "../components/accordion/accordion.js";
import { Button } from "../components/button/button.js";
import { Checkbox } from "../components/checkbox/checkbox.js";
import { Input } from "../components/input/input.js";
import { Select, SelectTrigger } from "../components/select/select.js";
import { Switch } from "../components/switch/switch.js";
import { Tabs, TabsList, TabsTab } from "../components/tabs/tabs.js";
import { Textarea } from "../components/textarea/textarea.js";
import { Toggle } from "../components/toggle/toggle.js";

/**
 * Every control shows where the keyboard is.
 *
 * Tailwind 4's `outline-none` sets `--tw-outline-style: none`, and `outline-2` draws with
 * `outline-style: var(--tw-outline-style)`. A class list that resets the outline and then
 * widens it on focus therefore draws a two-pixel outline of style `none`: nothing. Every
 * focus ring in the kit was invisible that way until 0.10.0. A focus width now always comes
 * with `outline-solid` under the same variant — the static check below refuses a source
 * file where it does not, and the walk below tabs through real controls and reads the
 * outline the browser actually draws.
 */
const meta = {
  title: "Guides/Focus",
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const SOURCES = import.meta.glob<string>(
  ["../components/**/*.tsx", "../lib/**/*.ts", "!../**/*.stories.tsx"],
  { query: "?raw", import: "default", eager: true },
);

/**
 * `focus-visible:outline-(length:--ui-focus-ring-width)` and its kin: a variant, then
 * an outline width, written as a token, a number or an arbitrary value.
 */
const WIDTH =
  /(?<variant>(?:[\w-]+:)+)outline-(?:\d+|\[[^\]]+\]|\(length:[^)]+\))(?=["\s`])/g;

/** Every focus outline width in the kit's sources comes with `outline-solid`. */
export const EveryFocusWidthHasAStyle: Story = {
  render: () => <p>Reads the kit&apos;s sources; nothing to show.</p>,
  play: async () => {
    const missing: string[] = [];
    let widths = 0;
    for (const [file, source] of Object.entries(SOURCES)) {
      for (const match of source.matchAll(WIDTH)) {
        const variant = match.groups?.variant ?? "";
        if (!variant.includes("focus")) continue;
        widths += 1;
        if (!source.includes(`${variant}outline-solid`)) {
          missing.push(`${file}: ${match[0]}`);
        }
      }
    }
    await expect(widths).toBeGreaterThan(0);
    await expect(missing).toEqual([]);
  },
};

function Controls() {
  return (
    <div className="flex max-w-md flex-col items-start gap-4">
      <Button>Button</Button>
      <Input aria-label="Input" placeholder="Input" />
      <Textarea aria-label="Textarea" placeholder="Textarea" />
      <Checkbox aria-label="Checkbox" />
      <Switch aria-label="Switch" />
      <Toggle aria-label="Toggle">B</Toggle>
      <Select>
        <SelectTrigger aria-label="Select" placeholder="Select" />
      </Select>
      <Tabs defaultValue="one">
        <TabsList>
          <TabsTab value="one">Tab</TabsTab>
          <TabsTab value="two">Other tab</TabsTab>
        </TabsList>
      </Tabs>
      <Accordion className="w-full">
        <AccordionItem value="a">
          <AccordionTrigger>Accordion</AccordionTrigger>
          <AccordionPanel>Panel</AccordionPanel>
        </AccordionItem>
      </Accordion>
    </div>
  );
}

/**
 * The outline drawn on whatever has keyboard focus, or on the nearest ancestor that draws
 * one for it (`focus-within`, as `Input` does around its field).
 */
function drawnOutline(element: Element) {
  for (let node: Element | null = element; node; node = node.parentElement) {
    const style = getComputedStyle(node);
    if (style.outlineStyle !== "none") {
      return { style: style.outlineStyle, width: style.outlineWidth };
    }
    if (node.matches("[data-testid=focus-walk]")) break;
  }
  return { style: "none", width: "0px" };
}

/** Tab through real controls: each one draws a solid two-pixel outline. */
export const KeyboardFocusIsVisible: Story = {
  render: () => (
    <div data-testid="focus-walk">
      <Controls />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const walk = within(canvasElement).getByTestId("focus-walk");
    const seen: Record<string, { style: string; width: string }> = {};
    for (let i = 0; i < 9; i += 1) {
      await userEvent.tab();
      const active = document.activeElement;
      if (!active || !walk.contains(active)) break;
      const name =
        active.getAttribute("aria-label") ?? active.textContent?.trim() ?? "";
      seen[name] = drawnOutline(active);
    }
    const solid = { style: "solid", width: "2px" };
    await expect(seen).toEqual({
      Button: solid,
      Input: solid,
      Textarea: solid,
      Checkbox: solid,
      Switch: solid,
      Toggle: solid,
      Select: solid,
      Tab: solid,
      Accordion: solid,
    });
  },
};
