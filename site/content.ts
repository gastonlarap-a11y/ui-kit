/**
 * The pages that are written by hand: the guides and the templates. The component
 * pages are not listed anywhere; they come from the package's own exports.
 *
 * Plain data, with no import: the build reads it to write one HTML file per route.
 */

export interface ContentEntry {
  slug: string;
  title: string;
  summary: string;
  /** The page's id on the Storybook site this one replaced, so old links still land. */
  legacy?: string;
}

export const GUIDES: readonly ContentEntry[] = [
  {
    slug: "getting-started",
    title: "Getting started",
    summary:
      "Install the package, set up the styles and render a first component.",
    legacy: "guides-getting-started",
  },
  {
    slug: "theming",
    title: "Theming",
    summary:
      "Three brands and two colour schemes, on the document or on any subtree.",
  },
  {
    slug: "customization",
    title: "Customization",
    summary: "Restate the --ui-* properties and watch every component follow.",
  },
  {
    slug: "tokens",
    title: "Tokens and contrast",
    summary: "Every colour pair, measured against WCAG AA in your own browser.",
    legacy: "guides-tokens",
  },
  {
    slug: "sizing",
    title: "Sizing",
    summary: "One height per size step, so controls line up in a row.",
    legacy: "guides-sizing",
  },
  {
    slug: "direction",
    title: "Right-to-left",
    summary:
      "Logical CSS throughout: the layout follows the document's direction.",
    legacy: "guides-direction",
  },
  {
    slug: "accessibility",
    title: "Accessibility",
    summary: "What is tested on every component, and what stays yours.",
  },
  {
    slug: "adoption",
    title: "Adopting in an existing app",
    summary: "Bridge the kit to a design system you already have.",
    legacy: "guides-host",
  },
];

export const TEMPLATES: readonly ContentEntry[] = [
  {
    slug: "dashboard",
    title: "Dashboard",
    summary:
      "A collapsible sidebar, ⌘K search, the month's numbers and recent activity.",
    legacy: "templates-dashboard",
  },
  {
    slug: "projects",
    title: "CRUD list",
    summary:
      "Search, pages, a dialog to create and edit, a confirmation before deleting.",
    legacy: "templates-crud-list",
  },
  {
    slug: "settings",
    title: "Settings",
    summary:
      "Tabs and cards of fields, with a bar to save or discard what changed.",
    legacy: "templates-settings",
  },
  {
    slug: "sign-in",
    title: "Sign in",
    summary:
      "Email and password, then a six-digit code, with every error state.",
    legacy: "templates-sign-in",
  },
  {
    slug: "sign-up",
    title: "Sign up",
    summary:
      "Name, email, password and the terms, then the email to confirm, with a resend.",
  },
  {
    slug: "forgot-password",
    title: "Forgot password",
    summary:
      "Ask for a reset link without revealing who has an account, and retry a failure.",
  },
  {
    slug: "reset-password",
    title: "Reset password",
    summary:
      "The link is checked, the rules are marked as they are met, an expired link says so.",
  },
  {
    slug: "record-detail",
    title: "Record detail",
    summary:
      "One customer: numbers, details, a timeline of activity, edit, suspend and delete.",
  },
  {
    slug: "team",
    title: "Team and roles",
    summary:
      "Members in a table, roles changed in place, invitations, and the last owner kept.",
  },
  {
    slug: "billing",
    title: "Billing and plans",
    summary:
      "Plan and usage, plans by month or year, the card on file, details and invoices.",
  },
];

export const SITE = {
  name: "@galarap/ui",
  tagline: "Accessible React components on Base UI and Tailwind CSS v4.",
  repository: "https://github.com/gastonlarap-a11y/ui-kit",
  npm: "https://www.npmjs.com/package/@galarap/ui",
} as const;
