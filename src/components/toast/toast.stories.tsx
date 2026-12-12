import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, waitFor, within } from "storybook/test";

import {
  expectBrandsDiffer,
  expectSchemesDiffer,
  readPerBrand,
  ThemeMatrixGrid,
} from "../../../.storybook/theme-matrix.js";
import { Button } from "../button/button.js";
import {
  createToastManager,
  ToastAction,
  ToastClose,
  ToastContent,
  ToastDescription,
  ToastProvider,
  ToastRoot,
  ToastTitle,
  ToastViewport,
  useToast,
} from "./toast.js";

const meta = {
  title: "Molecules/Toast",
  component: ToastProvider,
} satisfies Meta<typeof ToastProvider>;

export default meta;
type Story = StoryObj<typeof meta>;

/** `useToast` only works below a `ToastProvider`, so the trigger lives in its own component. */
function SaveButton() {
  const toast = useToast();

  return (
    <Button
      onClick={() =>
        toast.add({
          title: "Project saved",
          description: "All changes are live.",
        })
      }
    >
      Save project
    </Button>
  );
}

export const Default: Story = {
  render: (args) => (
    <ToastProvider {...args}>
      <SaveButton />
    </ToastProvider>
  ),
};

function PromiseButton() {
  const toast = useToast();

  return (
    <Button
      variant="outline"
      onClick={() =>
        void toast.promise(
          new Promise((resolve) => setTimeout(resolve, 1200)),
          {
            loading: { title: "Deploying…" },
            success: {
              title: "Deployed",
              description: "Live in every region.",
            },
            error: { title: "Deploy failed" },
          },
        )
      }
    >
      Deploy
    </Button>
  );
}

/** One toast that follows a promise through loading, success and failure. */
export const FromAPromise: Story = {
  render: (args) => (
    <ToastProvider {...args}>
      <PromiseButton />
    </ToastProvider>
  ),
};

export const AnnouncesAndDismisses: Story = {
  tags: ["!autodocs"],
  render: Default.render,
  play: async ({ canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole("button", { name: "Save project" }),
    );

    const body = within(document.body);
    const toast = await body.findByText("Project saved");
    await waitFor(() => expect(toast).toBeVisible());

    // Base UI keeps the close button out of the accessibility tree until the stack is
    // expanded or the button itself has focus, so a screen reader is not read a dismiss
    // control for every toast that passes by. Hovering is part of the flow, not noise.
    await userEvent.hover(body.getByRole("dialog", { name: "Project saved" }));

    await userEvent.click(await body.findByRole("button", { name: "Close" }));
    await waitFor(() =>
      expect(body.queryByText("Project saved")).not.toBeInTheDocument(),
    );
  },
};

/**
 * Raised from outside React. A store or a request helper holds a manager made once with
 * `createToastManager()`; the provider is handed the same manager.
 */
const outsideReact = createToastManager();

/** A product's own toast, drawn from the kit's parts. */
function OwnStack() {
  const { toasts } = useToast();

  return (
    <ToastViewport className="start-4 inset-e-auto w-96">
      {toasts.map((toast) => (
        <ToastRoot key={toast.id} toast={toast} className="border-s-4">
          <ToastContent>
            <ToastTitle />
            <ToastDescription
              data-base-ui-swipe-ignore=""
              className="select-text"
            />
            <ToastAction onClick={() => outsideReact.close(toast.id)}>
              Undo
            </ToastAction>
            <ToastClose />
          </ToastContent>
        </ToastRoot>
      ))}
    </ToastViewport>
  );
}

/**
 * `viewport={false}` leaves the stack to the product: here one pinned to the other
 * corner, with an action, raised by a manager that lives outside React.
 */
export const BuiltFromParts: Story = {
  render: (args) => (
    <ToastProvider {...args} toastManager={outsideReact} viewport={false}>
      <Button
        onClick={() =>
          outsideReact.add({
            title: "Branch deleted",
            description: "feature/login was removed from origin.",
          })
        }
      >
        Delete branch
      </Button>
      <OwnStack />
    </ToastProvider>
  ),
  play: async ({ canvasElement }) => {
    await userEvent.click(
      within(canvasElement).getByRole("button", { name: "Delete branch" }),
    );

    const body = within(document.body);
    const toast = await body.findByRole("dialog", { name: "Branch deleted" });
    await waitFor(() => expect(toast).toBeVisible());

    // Only the product's viewport: the provider drew none of its own.
    const viewports = document.querySelectorAll("[data-slot=toast-viewport]");
    await expect(viewports).toHaveLength(1);
    await expect(viewports[0]).toContainElement(toast);
    await expect(viewports[0]).toHaveClass("start-4", "w-96");
    await expect(viewports[0]).not.toHaveClass("inset-e-4", "w-80");
    await expect(toast).toHaveAttribute("data-slot", "toast");
    await expect(toast).toHaveClass("border-s-4", "rounded-(--ui-radius-lg)");
    await expect(
      body.getByText("feature/login was removed from origin."),
    ).toHaveAttribute("data-slot", "toast-description");

    await userEvent.hover(toast);
    await userEvent.click(body.getByRole("button", { name: "Undo" }));
    await waitFor(() =>
      expect(body.queryByText("Branch deleted")).not.toBeInTheDocument(),
    );
  },
};

/** Raised before any provider exists: at start-up, from a module, from a failed request. */
const beforeMount = createToastManager();
let raisedBeforeMount = false;

/**
 * A toast raised before its provider has mounted is shown once it does. Base UI's own
 * manager relays only to providers already listening, and dropped it.
 */
export const RaisedBeforeTheProviderMounts: Story = {
  tags: ["!autodocs"],
  render: (args) => {
    if (!raisedBeforeMount) {
      raisedBeforeMount = true;
      beforeMount.add({
        title: "Could not reach the server",
        description: "Raised before anything was listening.",
      });
    }
    return <ToastProvider {...args} toastManager={beforeMount} />;
  },
  play: async () => {
    const toast = await within(document.body).findByRole("dialog", {
      name: "Could not reach the server",
    });
    await waitFor(() => expect(toast).toBeVisible());
  },
};

/**
 * Triggers only. A toast is rendered by its provider's viewport on `<body>`, so it
 * follows the theme of `<html>` rather than the subtree that raised it — the same
 * portal limitation `PortalledDialogFollowsTheDocumentTheme` in `confirm.stories.tsx`
 * asserts for the whole kit.
 *
 * One provider wraps the whole matrix rather than one per cell, which is both how the
 * component is meant to be mounted and what keeps it valid: the viewport is a
 * `role="region"` landmark with a fixed name, so six providers would be six
 * indistinguishable landmarks and axe would rightly reject it.
 */
export const ThemeMatrix: Story = {
  parameters: {
    docs: {
      source: {
        code: [
          '<div className="dark">',
          '  <div data-theme="purple">',
          "    <ToastProvider>{children}</ToastProvider>",
          "  </div>",
          "</div>",
        ].join("\n"),
      },
    },
  },
  render: (args) => (
    <ToastProvider {...args}>
      <ThemeMatrixGrid>
        {(brand, scheme) => <RaiseButton label={`${scheme} ${brand}`} />}
      </ThemeMatrixGrid>
    </ToastProvider>
  ),
  play: async ({ canvasElement }) => {
    const triggerIn = (cell: HTMLElement) => within(cell).getByRole("button");

    await expectBrandsDiffer(
      readPerBrand(canvasElement, "light", triggerIn, "backgroundColor"),
    );
    await expectBrandsDiffer(
      readPerBrand(canvasElement, "dark", triggerIn, "backgroundColor"),
    );
    await expectSchemesDiffer(canvasElement);
  },
};

/** Raises a toast named after the theme it sits in. */
function RaiseButton({ label }: { label: string }) {
  const toast = useToast();
  return <Button onClick={() => toast.add({ title: label })}>{label}</Button>;
}
