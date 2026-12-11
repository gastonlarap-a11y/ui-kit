import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";
import type { ReactNode } from "react";

import {
  Avatar,
  AvatarFallback,
  AvatarGroup,
} from "../components/avatar/avatar.js";
import { Badge } from "../components/badge/badge.js";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../components/card/card.js";
import { Input } from "../components/input/input.js";
import { Pagination } from "../components/pagination/pagination.js";
import { Switch } from "../components/switch/switch.js";
import {
  Table,
  TableHead,
  TableHeader,
  TableRow,
} from "../components/table/table.js";

/**
 * Right-to-left, verified rather than assumed.
 *
 * The kit spends physical CSS in very few places — most of it is flex and gap, which are
 * direction-aware already — so the migration was small. What makes it hold is this story:
 * it renders the same components under `dir="ltr"` and `dir="rtl"` and reads back what the
 * browser computed, so a `pr-*` slipping into a component fails here.
 *
 * Three things could not be fixed by renaming a utility, because CSS has no logical form of
 * them: the switch thumb's travel, the toast's entry slide and the pagination chevrons.
 * Those carry an explicit `rtl:` variant instead, each with a comment saying why. Two of
 * them are shown below; the toast is not, because it renders into a portal and so takes
 * the direction of `<html>` rather than of either card.
 *
 * The avatar stack's overlap used to be a fourth. It is not: Tailwind v4 compiles
 * `space-x-*` to `margin-inline-*`, so it mirrors on its own, and the hand-written reverse
 * it carried pushed the first avatar out of the group.
 *
 * Use the Direction control in the toolbar to see any story in either direction. One
 * caveat, the same one theming has: a portalled popup reads the direction of `<html>`, not
 * of the subtree its trigger sits in.
 */
const meta = {
  title: "Guides/Direction",
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const DIRECTIONS = ["ltr", "rtl"] as const;
type Direction = (typeof DIRECTIONS)[number];

const TITLES: Record<Direction, string> = {
  ltr: "Left to right",
  rtl: "Right to left",
};

/**
 * Points along the reading direction. It is itself one of the glyphs CSS cannot flip, so
 * it carries the same `rtl:-scale-x-100` the pagination chevrons do.
 */
function ReadingArrow() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-4 text-fg-muted rtl:-scale-x-100"
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

/**
 * The title is English inside a card that may be right-to-left, so it is wrapped in
 * `<bdi>`: the heading still aligns to the start of the card, but its words keep their
 * own order instead of a trailing `rtl:` being moved to the far end of the line.
 */
function Section({
  title,
  children,
}: {
  title: ReactNode;
  children: ReactNode;
}) {
  return (
    <section className="flex flex-col gap-3">
      <h4 className="text-(length:--ui-text-xs)/(--ui-text-xs--line-height) font-medium text-fg-muted">
        <bdi>{title}</bdi>
      </h4>
      {children}
    </section>
  );
}

/**
 * Two cards side by side, one per direction, so the same row can be compared at a glance.
 * `dir` sits on the card itself, so its header mirrors along with what it holds.
 *
 * The children take the direction because anything with a landmark role needs a name
 * unique across the whole canvas — two `Pagination` navs both called "Pagination" are two
 * indistinguishable landmarks, and axe is right to say so.
 */
function Sample({
  children,
}: {
  children: (direction: Direction) => ReactNode;
}) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {DIRECTIONS.map((direction) => (
        <Card key={direction} dir={direction} data-testid={`dir-${direction}`}>
          <CardHeader className="flex-row items-center gap-2">
            <Badge variant="accent">{direction.toUpperCase()}</Badge>
            <CardTitle>{TITLES[direction]}</CardTitle>
            <ReadingArrow />
          </CardHeader>
          <CardContent className="flex flex-col gap-6">
            {children(direction)}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

export const BothDirections: Story = {
  parameters: {
    docs: {
      source: {
        code: '<html dir="rtl">',
      },
    },
  },
  render: () => (
    <Sample>
      {(direction) => (
        <>
          <Section title="Follows the writing direction">
            <Input
              aria-label={`Search ${direction}`}
              value="query"
              onValueChange={() => undefined}
              onClear={() => undefined}
              className="w-full"
            />
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Invoice</TableHead>
                </TableRow>
              </TableHeader>
            </Table>
            <AvatarGroup aria-label={`Project members ${direction}`}>
              <Avatar>
                <AvatarFallback>AL</AvatarFallback>
              </Avatar>
              <Avatar>
                <AvatarFallback>MR</AvatarFallback>
              </Avatar>
              <Avatar>
                <AvatarFallback>JK</AvatarFallback>
              </Avatar>
            </AvatarGroup>
          </Section>
          <Section
            title={
              <>
                Flipped by hand with <code>rtl:</code>
              </>
            }
          >
            <Pagination
              page={2}
              pageCount={5}
              label={`Pagination ${direction}`}
              onPageChange={() => undefined}
            />
            <Switch defaultChecked aria-label={`Notifications ${direction}`} />
          </Section>
        </>
      )}
    </Sample>
  ),
};

/**
 * Behaviour check, not a usage example — kept out of the docs page.
 *
 * Five assertions. The first three cover one kind of change the migration had to make
 * each: a layout that follows from flex alone, a `text-align` that must be `start` rather
 * than `left`, and a glyph that needs an explicit `rtl:` variant because CSS cannot flip
 * it. The fourth covers the other hand-flipped case the docs page shows, the switch
 * thumb's travel. The fifth guards the avatar stack, which must mirror with no `rtl:`
 * variant at all.
 */
export const LayoutMirrors: Story = {
  tags: ["!autodocs"],
  render: BothDirections.render,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const ltr = canvas.getByTestId("dir-ltr");
    const rtl = canvas.getByTestId("dir-rtl");

    // 1. The clear button sits on the trailing edge of the field, whichever edge that is.
    // It is a flex sibling rather than an absolutely positioned box, so this follows from
    // the writing direction with no utility of its own — which is exactly the point.
    const trailingSide = (root: HTMLElement) => {
      const field = within(root).getByRole("textbox").getBoundingClientRect();
      const button = within(root)
        .getByRole("button", { name: /Clear/ })
        .getBoundingClientRect();
      return button.left > field.left ? "right" : "left";
    };
    await expect(trailingSide(ltr)).toBe("right");
    await expect(trailingSide(rtl)).toBe("left");

    // 2. A table header aligns to the start of the line, not to the left of the screen.
    // The computed value stays the keyword, which is the point: `text-left` would not.
    await expect(
      getComputedStyle(within(ltr).getByRole("columnheader")).textAlign,
    ).toBe("start");

    // 3. The pagination chevrons mean previous and next, so they mirror. Tailwind v4
    // emits the individual `scale` property rather than a `transform`, so that is what
    // has to be read back.
    const glyph = (root: HTMLElement) => {
      const icon = root.querySelector('[data-slot="pagination-previous"] svg');
      if (!icon) throw new Error("no previous-page glyph rendered");
      return getComputedStyle(icon).scale;
    };
    await expect(glyph(rtl)).toBe("-1 1");
    await expect(glyph(ltr)).not.toBe(glyph(rtl));

    // 4. A checked switch's thumb rests on the trailing edge of its track. `translate-x`
    // has no logical form, so without `rtl:data-checked:-translate-x-4` the thumb would
    // leave the track on the right-to-left side.
    const centre = (rect: DOMRect) => rect.left + rect.width / 2;
    const thumbSide = (root: HTMLElement) => {
      const track = within(root).getByRole("switch");
      const thumb = track.querySelector('[data-slot="switch-thumb"]');
      if (!thumb) throw new Error("no switch thumb rendered");
      return centre(thumb.getBoundingClientRect()) >
        centre(track.getBoundingClientRect())
        ? "right"
        : "left";
    };
    await expect(thumbSide(ltr)).toBe("right");
    await expect(thumbSide(rtl)).toBe("left");

    // 5. Each avatar tucks under the one before it, in reading order, and the stack stays
    // inside its own box. Tailwind v4 compiles `space-x-*` to `margin-inline-*`, so this
    // needs no `rtl:` variant — and the `rtl:space-x-reverse` the group used to carry
    // pushed the first avatar 8px past the group's start edge, which the box check catches.
    const stack = (root: HTMLElement) => {
      const group = root.querySelector('[data-slot="avatar-group"]');
      if (!group) throw new Error("no avatar group rendered");
      const avatars = Array.from(
        group.querySelectorAll('[data-slot="avatar"]'),
        (avatar) => avatar.getBoundingClientRect(),
      );
      const [first, second] = avatars;
      if (!first || !second) throw new Error("fewer than two avatars rendered");
      return { box: group.getBoundingClientRect(), avatars, first, second };
    };
    const forward = stack(ltr);
    await expect(forward.second.left).toBeGreaterThan(forward.first.left);
    await expect(forward.second.left).toBeLessThan(forward.first.right);
    const backward = stack(rtl);
    await expect(backward.second.right).toBeLessThan(backward.first.right);
    await expect(backward.second.right).toBeGreaterThan(backward.first.left);
    for (const { box, avatars } of [forward, backward]) {
      for (const avatar of avatars) {
        await expect(avatar.left).toBeGreaterThanOrEqual(box.left);
        await expect(avatar.right).toBeLessThanOrEqual(box.right);
      }
    }
  },
};
