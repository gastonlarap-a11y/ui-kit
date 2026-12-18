import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, waitFor, within } from "storybook/test";

import type { CSSProperties, ReactNode } from "react";

import { Alert, AlertTitle } from "../components/alert/alert.js";
import { AppShellHeader } from "../components/app-shell/app-shell.js";
import { Badge } from "../components/badge/badge.js";
import { Button } from "../components/button/button.js";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../components/card/card.js";
import { Checkbox } from "../components/checkbox/checkbox.js";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "../components/dialog/dialog.js";
import { Input } from "../components/input/input.js";
import { Radio, RadioGroup } from "../components/radio/radio.js";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
} from "../components/select/select.js";
import { Switch } from "../components/switch/switch.js";
import {
  Table,
  TableBody,
  TableCell,
  TableRow,
} from "../components/table/table.js";
import { Tabs, TabsList, TabsTab } from "../components/tabs/tabs.js";
import { ToggleGroup } from "../components/toggle-group/toggle-group.js";
import { Toggle } from "../components/toggle/toggle.js";

/**
 * What importing the kit does to the application around it: nothing.
 *
 * `@galarap/ui/tokens.css` goes through the host's own Tailwind build, so anything it put
 * in `@theme` became part of the host's theme. It used to declare `--radius-md`,
 * `--shadow-sm`, `--text-sm` and `--ease-out`, which are Tailwind's own keys — and an
 * application with 238 `rounded-md` of its own saw every one of them grow from 6px to 10px
 * the moment it installed the kit. The kit's scale now lives in `--ui-*` custom properties
 * that only its components read.
 *
 * The other half is the reason to adopt the kit at all: a host restates those properties
 * and the components follow, without a `className` per call site.
 */
const meta = {
  title: "Guides/Host",
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Tailwind v4's own defaults for the four keys the kit used to redefine. Changing one of
 * these is a Tailwind release, not a kit decision.
 */
const TAILWIND_DEFAULTS = {
  radiusMd: "6px",
  shadowSm:
    "rgba(0, 0, 0, 0.1) 0px 1px 3px 0px, rgba(0, 0, 0, 0.1) 0px 1px 2px -1px",
  textSm: "14px",
  textSmLineHeight: "20px",
  easeOut: "cubic-bezier(0, 0, 0.2, 1)",
} as const;

/** Host markup next to a kit component, as an application would write it. */
function HostPage() {
  return (
    <div className="flex flex-col items-start gap-4">
      <div
        data-testid="host-box"
        className="rounded-md p-3 text-sm shadow-sm transition-colors ease-out"
      >
        The host application's own markup, with Tailwind's stock utilities.
      </div>
      <Button data-testid="kit-button">Kit button</Button>
    </div>
  );
}

/** A host restating the kit's scale for a denser product, as `HostCanRestateTheScale` does. */
const DENSE_SCALE = {
  "--ui-radius-md": "6px",
  "--ui-text-sm": "13px",
  "--ui-text-sm--line-height": "20px",
} as CSSProperties;

/** One side of the comparison: who wrote the markup, what it renders, what it resolved to. */
function Column({
  owner,
  title,
  description,
  facts,
  children,
}: {
  owner: string;
  title: string;
  description: string;
  facts: Array<[string, string]>;
  children: ReactNode;
}) {
  return (
    <Card>
      <CardHeader>
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="outline">{owner}</Badge>
          <CardTitle>{title}</CardTitle>
        </div>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <div className="flex min-h-20 items-center">{children}</div>
        <dl className="flex flex-col gap-1 border-t border-border pt-3">
          {facts.map(([term, value]) => (
            <div key={term} className="flex flex-wrap justify-between gap-x-4">
              <dt className="whitespace-nowrap text-fg-muted">
                <code>{term}</code>
              </dt>
              <dd className="whitespace-nowrap tabular-nums">{value}</dd>
            </div>
          ))}
        </dl>
      </CardContent>
    </Card>
  );
}

/**
 * The three things that have to hold, side by side. Every value printed here is also
 * asserted by one of this guide's behaviour checks, which run in CI but stay off this
 * page, so the page cannot drift from what the kit does.
 */
export const SideBySide: Story = {
  render: () => (
    <div className="grid gap-4 lg:grid-cols-3">
      <Column
        owner="host"
        title="Your utilities"
        description="Tailwind's stock keys keep their values after the kit is installed."
        facts={[
          ["rounded-md", "6px"],
          ["text-sm", "14px / 20px"],
        ]}
      >
        <div className="rounded-md border border-border bg-canvas p-3 text-sm shadow-sm">
          The host application's own markup.
        </div>
      </Column>
      <Column
        owner="kit"
        title="The kit's scale"
        description="Components read --ui-* properties that nothing else in the app reads."
        facts={[
          ["--ui-radius-md", "8px"],
          ["--ui-text-sm", "14px / 21px"],
        ]}
      >
        <Button>Kit button</Button>
      </Column>
      <Column
        owner="host + kit"
        title="Restated by the host"
        description="Set the properties once and every component follows, no className per call."
        facts={[
          ["--ui-radius-md", "6px"],
          ["--ui-text-sm", "13px / 20px"],
        ]}
      >
        <div style={DENSE_SCALE}>
          <Button>Dense button</Button>
        </div>
      </Column>
    </div>
  ),
};

export const HostUtilitiesKeepTheirDefaults: Story = {
  render: () => <HostPage />,
  play: async ({ canvasElement }) => {
    const box = within(canvasElement).getByTestId("host-box");
    const style = getComputedStyle(box);

    await expect({
      radiusMd: style.borderTopLeftRadius,
      /* Tailwind composes `box-shadow` from four empty ring layers plus the shadow
         itself, so the shadow is the trailing part of the computed value. */
      shadowSm: style.boxShadow.endsWith(TAILWIND_DEFAULTS.shadowSm)
        ? TAILWIND_DEFAULTS.shadowSm
        : style.boxShadow,
      textSm: style.fontSize,
      textSmLineHeight: style.lineHeight,
      easeOut: style.transitionTimingFunction,
    }).toEqual(TAILWIND_DEFAULTS);

    // The kit no longer pins the document to light: the browser default is `normal`.
    await expect(
      getComputedStyle(document.documentElement).colorScheme,
    ).not.toBe("light");
  },
};

/**
 * The kit's own components still render the kit's scale: moving it out of `@theme` was
 * not allowed to change what a component looks like.
 */
export const KitComponentsKeepTheKitScale: Story = {
  render: () => <HostPage />,
  play: async ({ canvasElement }) => {
    const button = within(canvasElement).getByTestId("kit-button");
    const style = getComputedStyle(button);

    await expect({
      radius: style.borderTopLeftRadius,
      fontSize: style.fontSize,
      lineHeight: style.lineHeight,
      easing: style.transitionTimingFunction,
    }).toEqual({
      radius: "8px",
      fontSize: "14px",
      lineHeight: "21px",
      easing: "cubic-bezier(0.16, 1, 0.3, 1)",
    });
  },
};

/**
 * Behaviour check, not a usage example.
 *
 * A host restating the scale on a subtree — here a denser one — moves the kit's component
 * with it: the properties inherit down to the component, so restating them on `:root` or
 * on any element above the component works alike.
 */
export const HostCanRestateTheScale: Story = {
  render: () => (
    <div style={DENSE_SCALE}>
      <Button data-testid="dense-button">Dense button</Button>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const style = getComputedStyle(
      within(canvasElement).getByTestId("dense-button"),
    );

    await expect({
      radius: style.borderTopLeftRadius,
      fontSize: style.fontSize,
      lineHeight: style.lineHeight,
    }).toEqual({ radius: "6px", fontSize: "13px", lineHeight: "20px" });
  },
};

/** One of everything a look property reaches, each findable by where it sits. */
function Specimen() {
  return (
    <div className="flex max-w-xl flex-col items-start gap-4">
      {(["sm", "md", "lg"] as const).map((size) => (
        <div key={size} id={`look-${size}`} className="flex items-center gap-2">
          <Button size={size}>
            <span aria-hidden>+</span>
            Button {size}
          </Button>
          <Input size={size} aria-label={`Input ${size}`} />
        </div>
      ))}
      <div id="look-states" className="flex items-center gap-4">
        <Button disabled>Disabled</Button>
        <Button variant="danger">Delete</Button>
        <Checkbox aria-label="Checkbox" />
        <RadioGroup aria-label="Radio" defaultValue="a">
          <Radio value="a" aria-label="Radio a" />
        </RadioGroup>
        <Switch aria-label="Switch" />
        <Badge>Badge</Badge>
      </div>
      <Select defaultValue="one">
        <SelectTrigger aria-label="Select" className="w-48" />
        <SelectContent>
          <SelectItem value="one">One</SelectItem>
          <SelectItem value="two">Two</SelectItem>
        </SelectContent>
      </Select>
      <Tabs defaultValue="one">
        <TabsList>
          <TabsTab value="one">Tab</TabsTab>
        </TabsList>
      </Tabs>
      <ToggleGroup aria-label="Alignment">
        <Toggle value="left" aria-label="Left">
          L
        </Toggle>
      </ToggleGroup>
      <Card>
        <CardHeader>
          <CardTitle>Card</CardTitle>
        </CardHeader>
        <CardContent>Content</CardContent>
      </Card>
      <Alert>
        <AlertTitle>Alert</AlertTitle>
      </Alert>
      <Table>
        <TableBody>
          <TableRow>
            <TableCell>Cell</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </div>
  );
}

/** The offsets and blur of the last layer of a computed `box-shadow`, without its colour. */
function shadowLengths(element: Element): string {
  return (
    /(?:-?[\d.]+px ?){4}$/.exec(getComputedStyle(element).boxShadow)?.[0] ?? ""
  );
}

/**
 * Every property that decides how a component looks: the value a host restates it to,
 * the element it must reach, what to read there, and what that reads before and after.
 * `before` is the value the kit drew before these were properties at all, so this list
 * is also what holds the defaults still.
 */
const LOOK: Array<{
  property: string;
  value: string;
  target: string;
  /** A CSS property to read from the computed style, or a function that reads it. */
  read: string | ((element: Element) => string);
  before: string;
  after: string;
}> = [
  // The two widths come first: the switch's thumb below is measured between them.
  {
    property: "--ui-border-width",
    value: "2px",
    target: "#look-md [data-slot=input-wrapper]",
    read: "border-top-width",
    before: "1px",
    after: "2px",
  },
  {
    property: "--ui-border-width-thick",
    value: "3px",
    target: "[data-slot=tabs-tab]",
    read: "border-bottom-width",
    before: "2px",
    after: "3px",
  },
  {
    property: "--ui-focus-ring-width",
    value: "3px",
    target: "#look-sm [data-slot=button]",
    read: "outline-width",
    before: "2px",
    after: "3px",
  },
  {
    property: "--ui-font-weight-medium",
    value: "600",
    target: "#look-md [data-slot=button]",
    read: "font-weight",
    before: "500",
    after: "600",
  },
  {
    property: "--ui-font-weight-semibold",
    value: "700",
    target: "[data-slot=card-title]",
    read: "font-weight",
    before: "600",
    after: "700",
  },
  {
    property: "--ui-disabled-opacity",
    value: "0.3",
    target: "#look-states [data-slot=button][disabled]",
    read: "opacity",
    before: "0.5",
    after: "0.3",
  },
  ...(
    [
      ["sm", "12px", "4px", "12px", "5px"],
      ["md", "12px", "6px", "14px", "7px"],
      ["lg", "16px", "8px", "20px", "9px"],
    ] as const
  ).flatMap(([size, field, fieldAfter, button, buttonAfter]) => [
    {
      property: `--ui-control-padding-${size}`,
      value: fieldAfter,
      target: `#look-${size} [data-slot=input-wrapper]`,
      read: "padding-inline-start" as const,
      before: field,
      after: fieldAfter,
    },
    {
      property: `--ui-button-padding-${size}`,
      value: buttonAfter,
      target: `#look-${size} [data-slot=button]`,
      read: "padding-inline-start" as const,
      before: button,
      after: buttonAfter,
    },
  ]),
  {
    property: "--ui-control-gap",
    value: "2px",
    target: "#look-md [data-slot=button]",
    read: "column-gap",
    before: "8px",
    after: "2px",
  },
  {
    // Flat by default: a shadow with no offset, no blur and no colour.
    property: "--ui-control-shadow",
    value: "0 0 0 3px red",
    target: "#look-md [data-slot=input-wrapper]",
    read: shadowLengths,
    before: "0px 0px 0px 0px",
    after: "0px 0px 0px 3px",
  },
  {
    property: "--ui-icon-size",
    value: "12px",
    target: "[data-slot=select-icon] svg",
    read: "width",
    before: "16px",
    after: "12px",
  },
  {
    property: "--ui-indicator-size",
    value: "15px",
    target: "[data-slot=checkbox]",
    read: "width",
    before: "20px",
    after: "15px",
  },
  {
    property: "--ui-indicator-size",
    value: "15px",
    target: "[data-slot=radio]",
    read: "height",
    before: "20px",
    after: "15px",
  },
  {
    // The dot is two fifths of the circle, so it follows without a property of its own.
    property: "--ui-indicator-size",
    value: "15px",
    target: "[data-slot=radio-indicator]",
    read: "width",
    before: "8px",
    after: "6px",
  },
  {
    property: "--ui-switch-width",
    value: "32px",
    target: "[data-slot=switch]",
    read: "width",
    before: "40px",
    after: "32px",
  },
  {
    property: "--ui-switch-height",
    value: "18px",
    target: "[data-slot=switch]",
    read: "height",
    before: "24px",
    after: "18px",
  },
  {
    // What is left of the track's height inside its border and its 2px of padding:
    // 24 − 2×1 − 2×2 before, 18 − 2×2 − 2×2 after.
    property: "--ui-switch-height",
    value: "18px",
    target: "[data-slot=switch-thumb]",
    read: "width",
    before: "18px",
    after: "10px",
  },
  {
    property: "--ui-surface-padding",
    value: "12px",
    target: "[data-slot=card]",
    read: "padding-top",
    before: "20px",
    after: "12px",
  },
  {
    property: "--ui-surface-gap",
    value: "8px",
    target: "[data-slot=card]",
    read: "row-gap",
    before: "16px",
    after: "8px",
  },
  {
    property: "--ui-popover-padding",
    value: "8px",
    target: "[data-slot=alert]",
    read: "padding-top",
    before: "16px",
    after: "8px",
  },
  {
    property: "--ui-popup-padding",
    value: "2px",
    target: "[data-slot=toggle-group]",
    read: "padding-top",
    before: "4px",
    after: "2px",
  },
  {
    property: "--ui-popup-padding",
    value: "2px",
    target: "[data-slot=select-content]",
    read: "padding-top",
    before: "4px",
    after: "2px",
  },
  {
    property: "--ui-item-padding-x",
    value: "4px",
    target: "[data-slot=select-item]",
    read: "padding-inline-start",
    before: "8px",
    after: "4px",
  },
  {
    property: "--ui-item-padding-y",
    value: "3px",
    target: "[data-slot=select-item]",
    read: "padding-top",
    before: "6px",
    after: "3px",
  },
  {
    property: "--ui-cell-padding-x",
    value: "6px",
    target: "[data-slot=table-cell]",
    read: "padding-inline-start",
    before: "16px",
    after: "6px",
  },
  {
    property: "--ui-cell-padding-y",
    value: "4px",
    target: "[data-slot=table-cell]",
    read: "padding-top",
    before: "10px",
    after: "4px",
  },
  {
    property: "--ui-badge-padding-x",
    value: "4px",
    target: "[data-slot=badge]",
    read: "padding-inline-start",
    before: "8px",
    after: "4px",
  },
  {
    property: "--ui-badge-padding-y",
    value: "1px",
    target: "[data-slot=badge]",
    read: "padding-top",
    before: "2px",
    after: "1px",
  },
];

function readLook(): Record<string, string> {
  return Object.fromEntries(
    LOOK.map(({ property, target, read }) => {
      const element = document.querySelector(target);
      if (!element) return [`${property} → ${target}`, "not on the page"];
      const value =
        typeof read === "function"
          ? read(element)
          : getComputedStyle(element).getPropertyValue(read);
      return [`${property} → ${target}`, value];
    }),
  );
}

/**
 * Behaviour check, not a usage example.
 *
 * A host with a design system of its own restates the look on the document, once, and
 * every component follows — the border, the focus ring, the weights, the padding of each
 * control, the indicators, the surfaces and the lists in a popup, which render into
 * `<body>` and so only ever see what the document declares.
 *
 * Read twice: before, where each value has to be what the kit drew when it was written
 * into the component, and after, where each has to be what the host said.
 */
export const HostCanRestateTheLook: Story = {
  render: () => <Specimen />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const root = document.documentElement;
    const key = ({ property, target }: (typeof LOOK)[number]) =>
      `${property} → ${target}`;

    // The popup's list has to exist to be measured, and the ring has to be drawn.
    await userEvent.click(canvas.getByRole("combobox", { name: "Select" }));
    await within(document.body).findByRole("option", { name: "Two" });
    await userEvent.keyboard("{Escape}");
    await userEvent.click(canvas.getByRole("combobox", { name: "Select" }));
    await within(document.body).findByRole("option", { name: "Two" });

    const ringed = canvasElement.querySelector<HTMLElement>(
      "#look-sm [data-slot=button]",
    );
    ringed?.focus();
    await expect(ringed).toHaveFocus();

    try {
      await expect(readLook()).toEqual(
        Object.fromEntries(LOOK.map((probe) => [key(probe), probe.before])),
      );

      for (const { property, value } of LOOK) {
        root.style.setProperty(property, value);
      }
      // A control eases its shadow and its colours, so the new values are not all
      // there in the frame the properties change.
      await waitFor(() =>
        expect(readLook()).toEqual(
          Object.fromEntries(LOOK.map((probe) => [key(probe), probe.after])),
        ),
      );
    } finally {
      for (const { property } of LOOK) root.style.removeProperty(property);
    }

    // The two that only show under a real pointer are held by their class instead.
    await expect(
      canvas.getByRole("button", { name: "Delete" }).className.split(" "),
    ).toEqual(
      expect.arrayContaining([
        "hover:opacity-(--ui-hover-opacity)",
        "active:translate-y-(--ui-press-offset)",
      ]),
    );
  },
};

/** The `backdrop-filter` an element computes to; WebKit before 18 only had the prefix. */
function backdropOf(element: Element): string {
  const style = getComputedStyle(element);
  return (
    style.backdropFilter ||
    style.getPropertyValue("-webkit-backdrop-filter") ||
    "nothing computed"
  );
}

/** How opaque an element's background is: `oklab(… / 0.85)` → `0.85`, no alpha → `1`. */
function alphaOf(element: Element): string {
  const { backgroundColor } = getComputedStyle(element);
  return /\/\s*([\d.]+)\)$/.exec(backgroundColor)?.[1] ?? "1";
}

/**
 * Every effect a host can restate: the property, what it is restated to, the element it
 * must reach and what that reads before and after. `before` is what the kit always
 * drew — no filter on what floats or on the veil, a blurred bar at 85% of the canvas.
 */
const EFFECTS: Array<{
  property: string;
  value: string;
  target: string;
  read: (element: Element) => string;
  before: string;
  after: string;
}> = [
  {
    property: "--ui-overlay-backdrop",
    value: "blur(4px)",
    target: "[data-slot=dialog-content]",
    read: backdropOf,
    before: "none",
    after: "blur(4px)",
  },
  {
    property: "--ui-scrim-backdrop",
    value: "blur(2px)",
    target: "[data-slot=dialog-backdrop]",
    read: backdropOf,
    before: "none",
    after: "blur(2px)",
  },
  {
    property: "--ui-bar-backdrop",
    value: "none",
    target: "[data-slot=app-shell-header]",
    read: backdropOf,
    before: "blur(8px)",
    after: "none",
  },
  {
    property: "--ui-bar-opacity",
    value: "100%",
    target: "[data-slot=app-shell-header]",
    read: alphaOf,
    before: "0.85",
    after: "1",
  },
];

function readEffects(): Record<string, string> {
  return Object.fromEntries(
    EFFECTS.map(({ property, target, read }) => {
      const element = document.querySelector(target);
      return [property, element ? read(element) : "not on the page"];
    }),
  );
}

/**
 * Behaviour check, not a usage example.
 *
 * Blur and translucency are the host's to ask for. What floats and the veil behind a
 * modal filter nothing until `--ui-overlay-backdrop` and `--ui-scrim-backdrop` say so,
 * and the blur the bar always had can be turned off, with how opaque it is. Read twice,
 * like the look: before, each is what the kit drew; after, what the host said.
 */
export const HostCanRestateTheEffects: Story = {
  render: () => (
    <>
      <AppShellHeader>Bar</AppShellHeader>
      <Dialog defaultOpen>
        <DialogContent>
          <DialogTitle>Effects</DialogTitle>
          <DialogDescription>
            A surface that floats, over a veil.
          </DialogDescription>
        </DialogContent>
      </Dialog>
    </>
  ),
  play: async () => {
    const root = document.documentElement;
    await within(document.body).findByRole("dialog", { name: "Effects" });
    try {
      await expect(readEffects()).toEqual(
        Object.fromEntries(
          EFFECTS.map((probe) => [probe.property, probe.before]),
        ),
      );
      for (const { property, value } of EFFECTS) {
        root.style.setProperty(property, value);
      }
      await waitFor(() =>
        expect(readEffects()).toEqual(
          Object.fromEntries(
            EFFECTS.map((probe) => [probe.property, probe.after]),
          ),
        ),
      );
    } finally {
      for (const { property } of EFFECTS) root.style.removeProperty(property);
    }
  },
};

/**
 * Behaviour check, not a usage example.
 *
 * A class the consumer passes still wins. The kit's class writes the whole
 * `backdrop-filter`, and comes later in the stylesheet than `backdrop-blur-*`, so a
 * `className="backdrop-blur-sm"` that was not merged against it would be dropped in
 * silence — with the property at its default, by a `none`. `cn` knows the two conflict.
 */
export const AClassOfTheConsumersOutranksTheEffect: Story = {
  render: () => (
    <>
      <AppShellHeader className="backdrop-blur-xs">Bar</AppShellHeader>
      <Dialog defaultOpen>
        <DialogContent
          className="backdrop-blur-sm"
          backdropProps={{ className: "backdrop-blur-md" }}
        >
          <DialogTitle>Effects</DialogTitle>
          <DialogDescription>
            A surface that floats, over a veil.
          </DialogDescription>
        </DialogContent>
      </Dialog>
    </>
  ),
  play: async () => {
    const root = document.documentElement;
    await within(document.body).findByRole("dialog", { name: "Effects" });
    const read = () =>
      ["app-shell-header", "dialog-content", "dialog-backdrop"].map((slot) => {
        const element = document.querySelector(`[data-slot=${slot}]`);
        return element ? backdropOf(element) : "not on the page";
      });
    const theirs = ["blur(4px)", "blur(8px)", "blur(12px)"];
    try {
      await expect(read()).toEqual(theirs);
      // And when the host has restated the property as well, the class is still closer.
      for (const { property } of EFFECTS.slice(0, 3)) {
        root.style.setProperty(property, "blur(20px)");
      }
      await expect(read()).toEqual(theirs);
    } finally {
      for (const { property } of EFFECTS) root.style.removeProperty(property);
    }
  },
};
