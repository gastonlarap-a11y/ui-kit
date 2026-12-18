import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, waitFor, within } from "storybook/test";

import { pageIsReady, SitePage } from "../../.storybook/site-story.js";
import {
  BOUNDARY_PAIRS,
  CHART_PAIRS,
  TEXT_PAIRS,
} from "../../site/lib/contrast.js";
import { resetSettings } from "../../site/lib/settings.js";

/**
 * The guides and the template pages of the docs site, each rendered whole and audited,
 * with the two that do something, the token editor and the contrast table, driven.
 */
const meta = {
  title: "Site/Guides",
  component: SitePage,
  parameters: { layout: "fullscreen" },
  beforeEach: resetSettings,
} satisfies Meta<typeof SitePage>;

export default meta;
type Story = StoryObj<typeof meta>;

const guide = (slug: string): Story => ({
  args: { path: `/guides/${slug}` },
  play: pageIsReady,
});

export const GettingStarted = guide("getting-started");
export const Theming = guide("theming");
export const Sizing = guide("sizing");
export const Direction = guide("direction");
export const Accessibility = guide("accessibility");
export const Adoption = guide("adoption");

/**
 * A preset restates the scale on the preview and nowhere else, the block to copy lists
 * exactly what changed, and "apply to this whole site" moves the page around it too.
 */
export const CustomizationRestatesTheScale: Story = {
  args: { path: "/guides/customization" },
  play: async (context) => {
    await pageIsReady(context);
    const { canvasElement } = context;
    const canvas = within(canvasElement);
    const preview = canvasElement.querySelector<HTMLElement>(
      '[data-slot="customization-preview"]',
    );
    if (!preview) throw new Error("the guide rendered no preview");
    const inside = within(preview).getByRole("button", {
      name: "Send invitation",
    });
    const outside = canvas.getByRole("button", {
      name: "Search",
    });
    const height = (element: HTMLElement) =>
      element.getBoundingClientRect().height;
    const code = () =>
      canvasElement.querySelector('[data-slot="code-block"]:last-of-type code')
        ?.textContent ?? "";

    await expect(height(inside)).toBe(36);
    await expect(code()).not.toContain("--ui-");

    await userEvent.click(canvas.getByRole("button", { name: "Compact" }));
    await waitFor(() => expect(height(inside)).toBe(32));
    await expect(height(outside)).toBe(32); // `sm` on the site: untouched, 32 by default
    await expect(code()).toContain("--ui-control-height-md: 32px;");
    await expect(code()).toContain("--ui-radius-md: 6px;");
    // Density is more than height: the padding inside the button moved too.
    await expect(code()).toContain("--ui-button-padding-md: 12px;");
    await expect(getComputedStyle(inside).paddingInlineStart).toBe("12px");
    await expect(code()).not.toContain("--ui-duration");
    await expect(
      canvas.getByRole("button", { name: "Compact" }),
    ).toHaveAttribute("aria-pressed", "true");

    // The whole site follows once asked: the header's `sm` button is 28px in Compact.
    await userEvent.click(
      canvas.getByRole("switch", { name: "Apply to this whole site" }),
    );
    await waitFor(() => expect(height(outside)).toBe(28));

    await userEvent.click(canvas.getByRole("button", { name: "Default" }));
    await waitFor(() => expect(height(inside)).toBe(36));
    await expect(height(outside)).toBe(32);
    await expect(code()).not.toContain("--ui-");
  },
};

/**
 * The look the kit drew before is a preset like the others: choosing it restates the
 * corners, the padding and the control shadow on the preview, and the block to paste
 * declares all of it once, on `:root`.
 */
export const CustomizationKeepsTheClassicLook: Story = {
  args: { path: "/guides/customization" },
  play: async (context) => {
    await pageIsReady(context);
    const { canvasElement } = context;
    const canvas = within(canvasElement);
    const preview = canvasElement.querySelector<HTMLElement>(
      '[data-slot="customization-preview"]',
    );
    if (!preview) throw new Error("the guide rendered no preview");
    const button = within(preview).getByRole("button", {
      name: "Send invitation",
    });
    const code = () =>
      canvasElement.querySelector('[data-slot="code-block"] code')
        ?.textContent ?? "";
    const classic =
      canvasElement.querySelector('[data-slot="classic-look"] code')
        ?.textContent ?? "";
    /** Offsets, blur and spread of the shadow the control sits on. */
    const shadow = () =>
      getComputedStyle(button)
        .boxShadow.split(/,(?![^(]*\))/)
        .at(-1)
        ?.replace(/(rgba?|oklch|oklab|color)\([^)]*\)/, "")
        .trim();
    const look = () => {
      const style = getComputedStyle(button);
      return [style.borderRadius, style.paddingInlineStart, shadow()];
    };

    // The default: tighter corners and a flat control.
    await expect(look()).toEqual(["8px", "14px", "0px 0px 0px 0px"]);

    await userEvent.click(canvas.getByRole("button", { name: "Classic" }));
    await waitFor(() =>
      expect(look()).toEqual(["10px", "16px", "0px 1px 2px 0px"]),
    );
    await expect(code()).toContain("--ui-radius-md: 10px;");
    await expect(code()).toContain("--ui-press-offset: 1px;");
    await expect(code()).toContain(
      "  --ui-control-shadow: var(--ui-shadow-sm);\n}",
    );
    // One rule: the shadow's colour is a `light-dark()`, so `:root` is enough.
    await expect(code().match(/\{/g)).toHaveLength(1);
    await expect(
      canvas.getByRole("button", { name: "Classic" }),
    ).toHaveAttribute("aria-pressed", "true");
    // The block to paste says the same, whatever is being tried above it.
    await expect(code()).toBe(classic);

    await userEvent.click(canvas.getByRole("button", { name: "Default" }));
    await waitFor(() =>
      expect(look()).toEqual(["8px", "14px", "0px 0px 0px 0px"]),
    );
    await expect(code()).not.toContain("--ui-");
  },
};

/** Every pair is measured here, in the browser, and every one clears its floor. */
export const TokensAreMeasuredLive: Story = {
  args: { path: "/guides/tokens" },
  play: async (context) => {
    await pageIsReady(context);
    const { canvasElement } = context;
    const pairs =
      TEXT_PAIRS.length + BOUNDARY_PAIRS.length + CHART_PAIRS.length;
    const ratios = () =>
      [...canvasElement.querySelectorAll('[data-slot="badge"]')]
        .map((badge) => badge.textContent ?? "")
        .filter((text) => /^\d+\.\d\d:1$/.test(text));

    await waitFor(() => expect(ratios()).toHaveLength(pairs));
    const light = ratios();

    await userEvent.click(
      within(canvasElement).getByRole("button", {
        name: "Switch to the dark scheme",
      }),
    );
    // Measured again in the new scheme: the numbers are not the light ones.
    await waitFor(() => expect(ratios()).not.toEqual(light));
    await expect(ratios()).toHaveLength(pairs);
    await expect(
      canvasElement.querySelectorAll('[data-slot="badge"].bg-danger'),
    ).toHaveLength(0);
  },
};

/**
 * A template's page: the width buttons resize the frame it runs in, and the code tab
 * shows the file itself.
 */
export const TemplatePage: Story = {
  args: { path: "/templates/dashboard" },
  play: async (context) => {
    await pageIsReady(context);
    const { canvasElement } = context;
    const canvas = within(canvasElement);
    const frame = canvasElement.querySelector<HTMLElement>(
      '[data-slot="template-frame"]',
    );
    if (!frame) throw new Error("the page rendered no frame");

    await userEvent.click(canvas.getByRole("button", { name: "Phone" }));
    await waitFor(() => expect(frame.getBoundingClientRect().width).toBe(390));
    await userEvent.click(canvas.getByRole("button", { name: "Desktop" }));
    await waitFor(() =>
      expect(frame.getBoundingClientRect().width).toBeGreaterThan(600),
    );

    await userEvent.click(canvas.getByRole("tab", { name: "Code" }));
    await waitFor(() =>
      expect(canvas.getByRole("tabpanel")).toHaveTextContent(
        'from "@galarap/ui";',
      ),
    );
    await expect(canvas.getByRole("tabpanel")).toHaveTextContent(
      "export function DashboardPage",
    );
  },
};

/**
 * A template takes its links as props, and the site points them at the sibling
 * previews: no link on a template leads nowhere.
 */
export const TemplateLinksLeadToTheirSiblings: Story = {
  args: { path: "/templates/sign-in/preview" },
  play: async (context) => {
    await pageIsReady(context);
    const canvas = within(context.canvasElement);
    await expect(
      await canvas.findByRole("link", { name: "Create one" }),
    ).toHaveAttribute("href", "#/templates/sign-up/preview");
    await expect(
      canvas.getByRole("link", { name: "Forgot password?" }),
    ).toHaveAttribute("href", "#/templates/forgot-password/preview");
  },
};
