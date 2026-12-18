import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { expect, userEvent, waitFor, within } from "storybook/test";

import { pageIsReady, SitePage } from "../../.storybook/site-story.js";
import { expectNoHorizontalScroll } from "../../.storybook/template-story.js";
import { TEMPLATES } from "../../site/content.js";
import { EXAMPLES } from "../../site/examples/manifest.js";
import { preferredAddress, withLocale } from "../../site/lib/router.js";
import {
  currentSettings,
  pickLocale,
  resetSettings,
  setSettings,
  type Locale,
} from "../../site/lib/settings.js";
import {
  legacyAppearance,
  legacyRedirect,
  PAGES,
} from "../../site/registry.js";

/**
 * The docs site's frame: navigation, search, appearance and the address book. The site
 * is an application built with the kit, and these are its tests, in the same form as
 * every other test in the repository.
 */
const meta = {
  title: "Site/Frame",
  component: SitePage,
  parameters: { layout: "fullscreen" },
  args: { path: "/" },
  beforeEach: resetSettings,
} satisfies Meta<typeof SitePage>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Home: Story = {
  play: async (context) => {
    await pageIsReady(context);
    const canvas = within(context.canvasElement);
    // Every page of the site is one click away from the start.
    const nav = canvas.getByRole("navigation", { name: "Documentation" });
    await expect(within(nav).getAllByRole("link")).toHaveLength(PAGES.length);
  },
};

/** The sidebar goes to a page, marks it current and moves the focus to its content. */
export const NavigatesFromTheSidebar: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const nav = canvas.getByRole("navigation", { name: "Documentation" });
    const link = within(nav).getByRole("link", { name: "Dialog" });
    await userEvent.click(link);

    await expect(
      await canvas.findByRole("heading", { level: 1, name: "Dialog" }),
    ).toBeVisible();
    await expect(link).toHaveAttribute("aria-current", "page");
    await waitFor(() => expect(canvas.getByRole("main")).toHaveFocus());
    // Its examples load too: a page reached by a click is as whole as one opened cold.
    await pageIsReady({ canvasElement });
  },
};

/** ⌘K finds a component by the name of one of its parts, and Enter opens its page. */
export const SearchFindsAPartByName: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", { name: "Search" }));
    const dialog = await within(document.body).findByRole("dialog", {
      name: "Search",
    });
    await waitFor(() =>
      expect(within(dialog).getByRole("combobox")).toHaveFocus(),
    );
    await userEvent.keyboard("AccordionTrigger{Enter}");

    await expect(
      await canvas.findByRole("heading", { level: 1, name: "Accordion" }),
    ).toBeVisible();
    await waitFor(() =>
      expect(
        within(document.body).queryByRole("dialog"),
      ).not.toBeInTheDocument(),
    );
  },
};

/**
 * The search knows a component by the names other kits give it: whoever looks for a
 * "modal" is looking for `Dialog`.
 */
export const SearchKnowsOtherNames: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", { name: "Search" }));
    const dialog = await within(document.body).findByRole("dialog", {
      name: "Search",
    });
    const input = within(dialog).getByRole("combobox");
    await waitFor(() => expect(input).toHaveFocus());

    await userEvent.keyboard("snackbar");
    // The dialog fades in: an option can be in it a moment before it can be seen.
    const toast = await within(dialog).findByRole("option", { name: /^Toast/ });
    await waitFor(() => expect(toast).toBeVisible());

    await userEvent.clear(input);
    await userEvent.keyboard("modal");
    // Two components answer to it: the plain one and the one that asks to confirm.
    await expect(
      await within(dialog).findByRole("option", { name: /^AlertDialog/ }),
    ).toBeVisible();
    await userEvent.click(
      within(dialog).getByRole("option", { name: /^Dialog/ }),
    );
    await expect(
      await canvas.findByRole("heading", { level: 1, name: "Dialog" }),
    ).toBeVisible();
  },
};

/**
 * Brand, scheme and direction are written on `<html>`, which is what makes them reach
 * a portalled popup, and each control shows the choice it holds.
 */
export const AppearanceIsWrittenOnTheDocument: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const root = document.documentElement;

    await userEvent.click(
      canvas.getByRole("button", { name: "Switch to the dark scheme" }),
    );
    await expect(root).toHaveClass("dark");
    await expect(
      canvas.getByRole("button", { name: "Switch to the light scheme" }),
    ).toBeVisible();

    await userEvent.click(canvas.getByRole("button", { name: "Preferences" }));
    const panel = within(
      await within(document.body).findByRole("dialog", { name: "Preferences" }),
    );
    await userEvent.click(panel.getByRole("button", { name: "Green" }));
    await expect(root).toHaveAttribute("data-theme", "green");
    await expect(panel.getByRole("button", { name: "Green" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    // Pressing the option that is on leaves it on: one is always chosen.
    await userEvent.click(panel.getByRole("button", { name: "Green" }));
    await expect(root).toHaveAttribute("data-theme", "green");

    await userEvent.click(panel.getByRole("button", { name: "Right to left" }));
    await expect(root).toHaveAttribute("dir", "rtl");

    // Following the system is a class of the site's, which `site.css` turns into
    // `color-scheme: light dark`; no script decides which scheme that is.
    await userEvent.click(panel.getByRole("button", { name: "Dark" }));
    await expect(root).toHaveClass("dark");
    await expect(root).not.toHaveClass("system");
    await userEvent.click(panel.getByRole("button", { name: "System" }));
    await expect(root).toHaveClass("system");
    await expect(root).not.toHaveClass("dark");
  },
};

/**
 * Code is written left to right whatever the page is: under `dir="rtl"` a code block,
 * a word of code inside a sentence and the package's name keep their own direction,
 * instead of having their punctuation moved to the other end.
 */
export const CodeStaysLeftToRight: Story = {
  args: { path: "/components/button" },
  play: async (context) => {
    setSettings({ direction: "rtl" });
    await pageIsReady(context);
    const { canvasElement } = context;
    await expect(document.documentElement).toHaveAttribute("dir", "rtl");

    // What an example renders is the example's own business: this is about the site.
    const code = [
      ...canvasElement.querySelectorAll<HTMLElement>("pre, code, kbd, bdi"),
    ].filter((element) => !element.closest("[data-slot=example-preview]"));
    await expect(code.length).toBeGreaterThan(10);
    const turned = code
      .filter((element) => getComputedStyle(element).direction !== "ltr")
      .map(
        (element) => `${element.tagName}: ${element.textContent.slice(0, 40)}`,
      );
    await expect(turned).toEqual([]);

    await expect(canvasElement.querySelector("bdi")).toHaveTextContent(
      "@galarap/ui",
    );
  },
};

export const UnknownAddress: Story = {
  args: { path: "/components/does-not-exist" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(
      await canvas.findByRole("heading", { name: "There is no page here" }),
    ).toBeVisible();
    await userEvent.click(
      canvas.getByRole("link", { name: "Back to the start" }),
    );
    await expect(
      await canvas.findByRole("heading", { level: 1 }),
    ).toHaveTextContent("Components that take the shape of your product");
  },
};

/** The addresses of the Storybook site this one replaced still land on their page. */
export const OldAddressesStillLand: Story = {
  play: async () => {
    await expect(legacyRedirect("?path=/docs/atoms-button--docs")).toBe(
      "/components/button",
    );
    await expect(
      legacyRedirect(
        "?path=/story/molecules-alertdialog--default&globals=theme:green",
      ),
    ).toBe("/components/alert-dialog");
    await expect(
      legacyRedirect("?path=/docs/guides-getting-started--docs"),
    ).toBe("/guides/getting-started");
    await expect(legacyRedirect("?path=/docs/templates-crud-list--docs")).toBe(
      "/templates/projects",
    );
    await expect(legacyRedirect("?path=/docs/guides-host--docs")).toBe(
      "/guides/adoption",
    );
    await expect(legacyRedirect("?path=/docs/nothing--docs")).toBeNull();
    await expect(legacyRedirect("")).toBeNull();
    // The theme the old link carried comes along, and nothing else does.
    await expect(
      legacyAppearance("?path=/docs/atoms-button--docs&globals=theme:green"),
    ).toEqual({ brand: "green" });
    await expect(legacyAppearance("?globals=theme:green;scheme:dark")).toEqual({
      brand: "green",
      scheme: "dark",
    });
    await expect(legacyAppearance("?globals=theme:red;scheme:sepia")).toEqual(
      {},
    );
  },
};

/** On a phone the navigation is a drawer, and choosing a page closes it. */
export const NavigatesOnAPhone: Story = {
  globals: { viewport: { value: "mobile1" } },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expectNoHorizontalScroll();

    await userEvent.click(
      canvas.getByRole("button", { name: "Open navigation" }),
    );
    const drawer = await within(document.body).findByRole("dialog", {
      name: "Documentation",
    });
    await userEvent.click(
      within(drawer).getByRole("link", { name: "Theming" }),
    );

    await expect(
      await canvas.findByRole("heading", { level: 1, name: "Theming" }),
    ).toBeVisible();
    await waitFor(() =>
      expect(
        within(document.body).queryByRole("dialog"),
      ).not.toBeInTheDocument(),
    );
    await expectNoHorizontalScroll();
  },
};

/**
 * A section of the sidebar folds from its heading and stays folded, and arriving on a
 * page opens the section that lists it: a reader who folded "Atoms" and then searched
 * for Button still sees where Button is.
 */
export const SidebarSectionsFold: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const nav = within(
      canvas.getByRole("navigation", { name: "Documentation" }),
    );
    const atoms = nav.getByRole("button", { name: "Atoms" });
    await expect(atoms).toHaveAttribute("aria-expanded", "true");
    await expect(nav.getByRole("link", { name: "Button" })).toBeVisible();

    await userEvent.click(atoms);
    await expect(atoms).toHaveAttribute("aria-expanded", "false");
    const button = nav.getByRole("link", { name: "Button" });
    await waitFor(() => expect(button).not.toBeVisible());
    // Remembered with the rest of the reader's choices, and the others are untouched.
    await expect(currentSettings().closedSections).toEqual(["Atoms"]);
    await expect(nav.getByRole("link", { name: "Dialog" })).toBeVisible();

    // The browser's find-in-page reads a folded section and says so with `beforematch`:
    // the section opens and is remembered as open, like one opened by hand.
    button
      .closest("[hidden]")
      ?.dispatchEvent(new Event("beforematch", { bubbles: true }));
    await waitFor(() => expect(atoms).toHaveAttribute("aria-expanded", "true"));
    await expect(currentSettings().closedSections).toEqual([]);
    await userEvent.click(atoms);
    await waitFor(() => expect(button).not.toBeVisible());

    await userEvent.click(canvas.getByRole("button", { name: "Search" }));
    const dialog = await within(document.body).findByRole("dialog", {
      name: "Search",
    });
    await waitFor(() =>
      expect(within(dialog).getByRole("combobox")).toHaveFocus(),
    );
    await userEvent.keyboard("buttonVariants{Enter}");
    await expect(
      await canvas.findByRole("heading", { level: 1, name: "Button" }),
    ).toBeVisible();
    await waitFor(() => expect(atoms).toHaveAttribute("aria-expanded", "true"));
    await expect(
      await nav.findByRole("link", { name: "Button" }),
    ).toHaveAttribute("aria-current", "page");
    await expect(currentSettings().closedSections).toEqual([]);
    await waitFor(() =>
      expect(
        within(document.body).queryByRole("dialog"),
      ).not.toBeInTheDocument(),
    );
  },
};

/**
 * The site reads in Spanish from the header's switch: the document says so in `lang`,
 * the frame, the page's own headings and the lists are translated, the choice is kept,
 * and what is code stays as it is written. English comes back from the same switch.
 */
export const ReadsInSpanish: Story = {
  args: { path: "/components/dialog" },
  play: async (context) => {
    await pageIsReady(context);
    const canvas = within(context.canvasElement);
    const root = document.documentElement;
    await expect(root).toHaveAttribute("lang", "en");

    const language = within(canvas.getByRole("group", { name: "Language" }));
    await userEvent.click(language.getByRole("button", { name: /Español$/ }));
    await waitFor(() => expect(root).toHaveAttribute("lang", "es"));
    // Kept as the reader's preference, and the address moved to the Spanish page.
    await expect(currentSettings().locale).toBe("es");

    const nav = within(
      await canvas.findByRole("navigation", { name: "Documentación" }),
    );
    await expect(nav.getByRole("button", { name: "Moléculas" })).toBeVisible();
    await expect(
      nav.getByRole("link", { name: "Primeros pasos" }),
    ).toBeVisible();
    // A component keeps its name: it is what the code calls it.
    await expect(nav.getByRole("link", { name: "Dialog" })).toHaveAttribute(
      "aria-current",
      "page",
    );
    // The reference's Spanish is downloaded when it is first read.
    await pageIsReady(context);
    await expect(canvas.getByText("Diálogo modal.")).toBeVisible();
    await expect(
      canvas.getByRole("heading", { level: 2, name: "Ejemplos" }),
    ).toBeVisible();
    await expect(
      canvas.getByRole("heading", { level: 2, name: "Teclado" }),
    ).toBeVisible();
    await expect(canvas.getByText("Cierra el diálogo.")).toBeVisible();
    await expect(
      canvas.getByRole("heading", { level: 2, name: "Referencia de API" }),
    ).toBeVisible();
    await expect(
      canvas.getAllByRole("button", { name: "Copiar código" }).length,
    ).toBeGreaterThan(0);
    await expect(document.title).toBe("Dialog · @galarap/ui");

    // A written guide is in Spanish from its title down.
    await userEvent.click(nav.getByRole("link", { name: "Primeros pasos" }));
    await expect(
      await canvas.findByRole("heading", { level: 1, name: "Primeros pasos" }),
    ).toBeVisible();
    await expect(document.title).toBe("Primeros pasos · @galarap/ui");
    await expect(
      canvas.getByRole("heading", { level: 2, name: "Instalación" }),
    ).toBeVisible();
    await expect(canvas.getByText(/^Requiere React 19 y/)).toBeVisible();
    // The page before and after are offered in the same language.
    await expect(
      within(canvas.getByRole("navigation", { name: "Más páginas" })).getByRole(
        "link",
        { name: "Siguiente Temas" },
      ),
    ).toBeVisible();
    await pageIsReady(context);

    await userEvent.click(
      within(canvas.getByRole("group", { name: "Idioma" })).getByRole(
        "button",
        {
          name: /English$/,
        },
      ),
    );
    await waitFor(() => expect(root).toHaveAttribute("lang", "en"));
    await expect(currentSettings().locale).toBe("en");
    await expect(
      await canvas.findByRole("heading", { level: 1, name: "Getting started" }),
    ).toBeVisible();
  },
};

/**
 * The address names the language. `/es/…` reads in Spanish for a reader who prefers
 * English too, which is what lets a link and a search engine mean one language, and
 * every link on the page stays in it. Opening it changes nobody's preference.
 */
export const TheAddressNamesTheLanguage: Story = {
  args: { path: "/es/components/dialog" },
  play: async (context) => {
    await pageIsReady(context);
    const canvas = within(context.canvasElement);
    await expect(currentSettings().locale).toBe("en");
    await expect(document.documentElement).toHaveAttribute("lang", "es");
    await expect(
      canvas.getByRole("heading", { level: 2, name: "Ejemplos" }),
    ).toBeVisible();

    // The reference says what each thing does in Spanish, and what is code stays as
    // the code writes it.
    // Said twice on the page: under its title, and where its own props are listed.
    await expect(
      canvas.getAllByText(/^Diálogo modal\. La retención del foco/),
    ).toHaveLength(2);
    const props = within(
      canvas.getByRole("region", { name: "Props de Dialog" }),
    );
    await expect(
      props.getByText(
        "Manejador que se llama cuando el diálogo se abre o se cierra.",
      ),
    ).toBeVisible();
    // The prop's own name, and the same name inside another prop's description.
    await expect(props.getAllByText("onOpenChange")).toHaveLength(2);
    await expect(
      props.getByText("preventUnmountOnClose()").closest("li"),
    ).toHaveTextContent(/^unmount: termina la fase de cierre del diálogo/);
    await expect(canvas.queryByText(/^Modal dialog\./)).toBeNull();
    // An example is code too: its stage says its words are English.
    const stages = context.canvasElement.querySelectorAll(
      '[data-slot="example-preview"]',
    );
    await expect(stages.length).toBeGreaterThan(0);
    for (const stage of stages) {
      await expect(stage).toHaveAttribute("lang", "en");
    }

    const nav = within(
      canvas.getByRole("navigation", { name: "Documentación" }),
    );
    const guide = nav.getByRole("link", { name: "Primeros pasos" });
    await expect(guide).toHaveAttribute("href", "#/es/guides/getting-started");
    await userEvent.click(guide);
    await expect(
      await canvas.findByRole("heading", { level: 1, name: "Primeros pasos" }),
    ).toBeVisible();
    await expect(currentSettings().locale).toBe("en");
  },
};

/**
 * An example or a template on its own is code, which is not translated: the document
 * a frame loads is English at a Spanish address too.
 */
export const AStandalonePreviewIsEnglish: Story = {
  args: { path: "/es/templates/sign-in/preview" },
  play: async (context) => {
    await pageIsReady(context);
    await waitFor(() =>
      expect(document.documentElement).toHaveAttribute("lang", "en"),
    );
  },
};

/**
 * A list in a comment is a list on the page, whether or not a blank line sets it off
 * from the sentence that leads into it, and a line that carries an item on belongs to
 * that item. Base UI writes its comments both ways.
 */
export const TheReferenceKeepsItsLists: Story = {
  args: { path: "/components/dialog" },
  play: async (context) => {
    await pageIsReady(context);
    const props = within(
      within(context.canvasElement).getByRole("region", {
        name: "Props of Dialog",
      }),
    );
    const allowed = props
      .getByText(/^: user interaction with the rest of the document is allowed/)
      .closest("li");
    await expect(allowed?.parentElement?.children).toHaveLength(3);
    await expect(
      props.getByText(
        "Determines if the dialog enters a modal state when open.",
      ),
    ).toBeVisible();

    const unmount = props.getByText("preventUnmountOnClose()").closest("li");
    await expect(unmount).toHaveTextContent(
      /^unmount: Ends the closing phase.*decided by keepMounted on the portal\.$/,
    );
    await expect(unmount?.parentElement?.children).toHaveLength(2);
  },
};

/**
 * The stage keeps an example from being wider than the page, and no more than that: an
 * example that says how wide it wants to be is drawn that wide. The stage's rule used
 * to outrank the example's own `max-w-*`, so every one of them filled the stage.
 */
export const AnExampleKeepsItsOwnWidth: Story = {
  args: { path: "/components/donut-chart" },
  play: async (context) => {
    await pageIsReady(context);
    const chart = context.canvasElement.querySelector(
      '[data-slot="example-preview"] > [data-slot="donut-chart"]',
    );
    if (!chart) throw new Error("no chart on the stage");
    await expect(chart.className.split(" ")).toContain("max-w-sm");
    await expect(chart.getBoundingClientRect().width).toBe(384);
  },
};

/**
 * An address that names no language leads to the one the reader prefers, and only
 * such an address moves. Until they choose, the preference is the first of their
 * browser's languages the site is written in.
 */
export const AnUnprefixedAddressFollowsThePreference: Story = {
  render: () => <p>Checks where an address leads for each preference.</p>,
  play: async () => {
    const base = "/ui-kit/";
    await expect(
      preferredAddress("/ui-kit/components/button/", base, "es"),
    ).toBe("/ui-kit/es/components/button/");
    await expect(preferredAddress("/ui-kit/", base, "es")).toBe("/ui-kit/es/");
    await expect(preferredAddress("/ui-kit", base, "es")).toBe("/ui-kit/es/");
    // Already where they belong.
    await expect(
      preferredAddress("/ui-kit/components/button/", base, "en"),
    ).toBeNull();
    await expect(
      preferredAddress("/ui-kit/es/components/button/", base, "es"),
    ).toBeNull();
    // A Spanish address is Spanish for a reader who prefers English too.
    await expect(
      preferredAddress("/ui-kit/es/components/button/", base, "en"),
    ).toBeNull();
    // Served from the root, as the development server does.
    await expect(preferredAddress("/guides/theming", "/", "es")).toBe(
      "/es/guides/theming/",
    );
    // A first segment that only starts like a language is a page.
    await expect(preferredAddress("/escape/", "/", "es")).toBe("/es/escape/");

    await expect(pickLocale(["ca", "es", "en"])).toBe("es");
    await expect(pickLocale(["es-CL"])).toBe("es");
    await expect(pickLocale(["en-GB", "es"])).toBe("en");
    await expect(pickLocale(["fr"])).toBe("en");
    await expect(pickLocale([])).toBe("en");
  },
};

/** Every page ends by offering the one before it and the one after it. */
export const PagerLeadsOn: Story = {
  args: { path: "/components/button" },
  play: async (context) => {
    await pageIsReady(context);
    const canvas = within(context.canvasElement);
    const pager = within(
      canvas.getByRole("navigation", { name: "More pages" }),
    );
    // In the order the sidebar lists the pages, which is the order of the registry.
    const at = PAGES.findIndex((page) => page.path === "/components/button");
    const before = PAGES[at - 1]?.title ?? "";
    const after = PAGES[at + 1]?.title ?? "";
    await expect([before, after]).not.toContain("");
    await expect(
      pager.getByRole("link", { name: `Previous ${before}` }),
    ).toHaveAttribute("rel", "prev");
    const next = pager.getByRole("link", { name: `Next ${after}` });
    await userEvent.click(next);
    await expect(
      await canvas.findByRole("heading", { level: 1, name: after }),
    ).toBeVisible();
    await pageIsReady(context);
  },
};

function Walk({ addresses }: { addresses: readonly string[] }) {
  const [at, setAt] = useState(0);
  const path = addresses[at];
  return (
    <>
      {path ? <SitePage path={path} /> : null}
      {/* Outside the site: the story's own way to move on, where a script can reach
          it whatever the page under test has drawn. */}
      <button
        type="button"
        data-testid="next-address"
        data-address={path}
        className="fixed end-2 bottom-2 z-50 rounded-(--ui-radius-sm) bg-fg px-2 py-1 text-(length:--ui-text-xs)/(--ui-text-xs--line-height) text-canvas"
        onClick={() => setAt((current) => current + 1)}
      >
        Next ({at + 1}/{addresses.length})
      </button>
    </>
  );
}

/**
 * Opens each address in turn at 320 px: every one draws without an error and without
 * pushing the page sideways. One story per section, so a failure names its section and
 * no single test has seventy pages to get through.
 */
const fitsAPhone = (pages: readonly string[], locale: Locale = "en"): Story => {
  // Spanish runs longer, and its pages have addresses of their own.
  const addresses = pages.map((page) => withLocale(page, locale));
  return {
    globals: { viewport: { value: "mobile1" } },
    render: () => <Walk addresses={addresses} />,
    play: async ({ canvasElement }) => {
      await expect(addresses.length).toBeGreaterThan(0);
      await waitFor(() =>
        expect(document.documentElement).toHaveAttribute("lang", locale),
      );
      const next = within(canvasElement).getByTestId("next-address");
      for (const address of addresses) {
        await expect(next).toHaveAttribute("data-address", address);
        // Named in the assertion itself, so a failure says which address and what it drew.
        await waitFor(
          async () => {
            await expect({
              address,
              unfinished: [
                ...canvasElement.querySelectorAll(
                  "[data-pending], [data-failed]",
                ),
              ].map((node) => node.textContent || "still loading"),
            }).toEqual({ address, unfinished: [] });
          },
          { timeout: 5000 },
        );
        // Two frames on: a page that measures itself draws its result a frame later, and
        // that result is part of what has to fit.
        await new Promise((resolve) =>
          requestAnimationFrame(() => requestAnimationFrame(resolve)),
        );
        try {
          await expectNoHorizontalScroll();
        } catch (error) {
          throw new Error(`${address} scrolls sideways at 320px`, {
            cause: error,
          });
        }
        if (address !== addresses.at(-1)) await userEvent.click(next);
      }
    },
  };
};

const pathsOf = (...sections: string[]) =>
  PAGES.filter((page) => sections.includes(page.section)).map(
    (page) => page.path,
  );
const MOLECULES = pathsOf("Molecules");
const HALF = Math.ceil(MOLECULES.length / 2);

export const GuidesFitAPhone = fitsAPhone(["/", ...pathsOf("Guides")]);
export const AtomsFitAPhone = fitsAPhone(pathsOf("Atoms"));
export const MoleculesFitAPhone = fitsAPhone(MOLECULES.slice(0, HALF));
export const MoreMoleculesFitAPhone = fitsAPhone(MOLECULES.slice(HALF));
export const OrganismsAndTemplatesFitAPhone = fitsAPhone(
  pathsOf("Organisms", "Templates"),
);
/**
 * The same walk in Spanish, where a heading or a button is often a third longer: the
 * start, every guide, one page of each kind of component, and the template pages.
 */
export const SpanishFitsAPhone = fitsAPhone(
  [
    "/",
    ...pathsOf("Guides"),
    "/components/button",
    "/components/data-table",
    "/components/app-shell",
    ...pathsOf("Templates"),
  ],
  "es",
);
/** Each framed example and template preview, as the single document it is on the site. */
export const FramedDocumentsFitAPhone = fitsAPhone([
  ...Object.entries(EXAMPLES).flatMap(([slug, entries]) =>
    entries
      .filter((entry) => entry.frame !== undefined)
      .map((entry) => `/examples/${slug}/${entry.file}`),
  ),
  ...TEMPLATES.map((template) => `/templates/${template.slug}/preview`),
]);
