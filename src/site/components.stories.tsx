import type { Meta, StoryObj } from "@storybook/react-vite";

import { pageIsReady, SitePage } from "../../.storybook/site-story.js";
import { resetSettings } from "../../site/lib/settings.js";

/**
 * Every component's page of the docs site, rendered whole: its examples load and run,
 * its reference table is built from the types, and axe audits the result. An example
 * that throws, or a page that fails WCAG, fails here by the component's name.
 *
 * `Site/Consistency` refuses a component that has no story in this file.
 */
const meta = {
  title: "Site/Components",
  component: SitePage,
  parameters: { layout: "fullscreen" },
  beforeEach: resetSettings,
} satisfies Meta<typeof SitePage>;

export default meta;
type Story = StoryObj<typeof meta>;

const page = (slug: string): Story => ({
  args: { path: `/components/${slug}` },
  play: pageIsReady,
});

export const Accordion = page("accordion");
export const Alert = page("alert");
export const AlertDialog = page("alert-dialog");
export const AppShell = page("app-shell");
export const Autocomplete = page("autocomplete");
export const Avatar = page("avatar");
export const Badge = page("badge");
export const BarChart = page("bar-chart");
export const Breadcrumb = page("breadcrumb");
export const Button = page("button");
export const Calendar = page("calendar");
export const Card = page("card");
export const Carousel = page("carousel");
export const Checkbox = page("checkbox");
export const CheckboxGroup = page("checkbox-group");
export const Code = page("code");
export const Collapsible = page("collapsible");
export const Combobox = page("combobox");
export const CommandMenu = page("command-menu");
export const Confirm = page("confirm");
export const ContextMenu = page("context-menu");
export const DataTable = page("data-table");
export const DatePicker = page("date-picker");
export const DescriptionList = page("description-list");
export const Dialog = page("dialog");
export const DonutChart = page("donut-chart");
export const Drawer = page("drawer");
export const DropdownMenu = page("dropdown-menu");
export const EmptyState = page("empty-state");
export const Field = page("field");
export const Fieldset = page("fieldset");
export const FileUpload = page("file-upload");
export const Form = page("form");
export const Input = page("input");
export const Kbd = page("kbd");
export const LineChart = page("line-chart");
export const Menubar = page("menubar");
export const Meter = page("meter");
export const NavigationMenu = page("navigation-menu");
export const NumberField = page("number-field");
export const OtpField = page("otp-field");
export const PageHeader = page("page-header");
export const Pagination = page("pagination");
export const Popover = page("popover");
export const PreviewCard = page("preview-card");
export const Progress = page("progress");
export const Radio = page("radio");
export const ScrollArea = page("scroll-area");
export const Select = page("select");
export const Separator = page("separator");
export const Skeleton = page("skeleton");
export const Slider = page("slider");
export const Sparkline = page("sparkline");
export const Spinner = page("spinner");
export const Stat = page("stat");
export const Stepper = page("stepper");
export const Switch = page("switch");
export const Table = page("table");
export const Tabs = page("tabs");
export const Textarea = page("textarea");
export const Timeline = page("timeline");
export const Toast = page("toast");
export const Toggle = page("toggle");
export const ToggleGroup = page("toggle-group");
export const Toolbar = page("toolbar");
export const Tooltip = page("tooltip");
