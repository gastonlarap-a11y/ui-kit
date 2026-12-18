import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, waitFor, within } from "storybook/test";

import { TeamPage } from "../../site/templates/team.js";
import { expectNoHorizontalScroll } from "../../.storybook/template-story.js";

/**
 * The people on a team and their roles: change a role in place, invite from a dialog,
 * remove after a confirmation. Copy the file into your app and swap `wait` for your API.
 */
const meta = {
  title: "Templates/Team",
  component: TeamPage,
  parameters: {
    layout: "fullscreen",
  },
} satisfies Meta<typeof TeamPage>;

export default meta;
type Story = StoryObj<typeof meta>;

/** The table has loaded once Ada's own row is in it. */
const loaded = (canvasElement: HTMLElement) =>
  within(canvasElement).findByRole(
    "row",
    { name: /Ada Lovelace/ },
    { timeout: 3000 },
  );

export const Default: Story = {
  play: async ({ canvasElement }) => {
    await loaded(canvasElement);
  },
};

/**
 * Behaviour check, not a usage example. Runs in the green, dark document so axe audits
 * the page outside the default theme.
 *
 * Inviting refuses an address that is already there, reports a request that fails, and
 * adds an invited row that holds a seat. A role changes in place; the only owner cannot
 * be demoted; removing asks first; an invitation can be revoked.
 */
export const InvitesChangesRolesAndRemoves: Story = {
  globals: { theme: "green", scheme: "dark" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const body = within(document.body);
    await loaded(canvasElement);
    await expect(canvas.getByText(/^5 of 10 seats used/)).toBeVisible();

    // Invite: already here, then a failed request, then one that works.
    await userEvent.click(
      canvas.getByRole("button", { name: "Invite people" }),
    );
    const dialog = within(
      await body.findByRole("dialog", { name: "Invite people" }),
    );
    const send = () =>
      userEvent.click(dialog.getByRole("button", { name: "Send invitation" }));
    const email = dialog.getByLabelText("Email");

    await send();
    // The dialog is still fading in when the message appears inside it.
    await waitFor(() =>
      expect(dialog.getByText("Enter an email.")).toBeVisible(),
    );
    await userEvent.type(email, "alan@example.com");
    await send();
    await expect(
      await dialog.findByText(
        "They are already on the team, or already invited.",
      ),
    ).toBeVisible();

    await userEvent.clear(email);
    await userEvent.type(email, "offline@example.com");
    await send();
    await expect(
      await dialog.findByText("We could not send the invitation"),
    ).toBeVisible();
    await expect(canvas.getByText(/^5 of 10 seats used/)).toBeVisible();

    await userEvent.clear(email);
    await userEvent.type(email, "katherine@example.com");
    await send();
    const invited = await canvas.findByRole("row", {
      name: /katherine@example\.com/,
    });
    await expect(invited).toHaveTextContent("Invited");
    await expect(canvas.getByText(/^6 of 10 seats used/)).toBeVisible();
    await waitFor(() =>
      // By name: the toast that confirms the invitation is a dialog too.
      expect(
        body.queryByRole("dialog", { name: "Invite people" }),
      ).not.toBeInTheDocument(),
    );

    // A role changes in place.
    await userEvent.click(
      canvas.getByRole("combobox", { name: "Role of Grace Hopper" }),
    );
    await userEvent.click(await body.findByRole("option", { name: "Admin" }));
    await waitFor(() =>
      expect(
        canvas.getByRole("combobox", { name: "Role of Grace Hopper" }),
      ).toHaveTextContent("Admin"),
    );

    // The only owner stays an owner, and the page says why.
    await userEvent.click(
      canvas.getByRole("combobox", { name: "Role of Ada Lovelace" }),
    );
    await userEvent.click(await body.findByRole("option", { name: "Viewer" }));
    await expect(
      await canvas.findByText("That would leave the team without an owner"),
    ).toBeVisible();
    await expect(
      canvas.getByRole("combobox", { name: "Role of Ada Lovelace" }),
    ).toHaveTextContent("Owner");
    await userEvent.click(canvas.getByRole("button", { name: "Dismiss" }));
    await expect(canvas.queryByRole("alert")).not.toBeInTheDocument();

    // Removing asks first.
    await userEvent.click(
      canvas.getByRole("button", { name: "Actions for Edsger Dijkstra" }),
    );
    await userEvent.click(
      await body.findByRole("menuitem", { name: "Remove from team" }),
    );
    await userEvent.click(
      within(
        await body.findByRole("alertdialog", {
          name: "Remove Edsger Dijkstra from the team?",
        }),
      ).getByRole("button", { name: "Remove" }),
    );
    await waitFor(() =>
      expect(
        canvas.queryByRole("row", { name: /Edsger Dijkstra/ }),
      ).not.toBeInTheDocument(),
    );

    // An invitation is revoked, not "removed", and frees its seat.
    await userEvent.click(
      canvas.getByRole("button", { name: "Actions for katherine@example.com" }),
    );
    await userEvent.click(
      await body.findByRole("menuitem", { name: "Revoke invitation" }),
    );
    await userEvent.click(
      within(await body.findByRole("alertdialog")).getByRole("button", {
        name: "Revoke invitation",
      }),
    );
    await waitFor(() =>
      expect(canvas.getByText(/^4 of 10 seats used/)).toBeVisible(),
    );
    await waitFor(() =>
      expect(body.queryByRole("alertdialog")).not.toBeInTheDocument(),
    );
  },
};

/** Behaviour check, not a usage example. A team of one says so and offers the invite. */
export const WithOnlyYou: Story = {
  args: {
    initialMembers: [
      {
        id: "m1",
        name: "Ada Lovelace",
        email: "ada@example.com",
        role: "owner",
        status: "active",
        lastActive: "Today",
        you: true,
      },
    ],
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await loaded(canvasElement);
    await expect(
      canvas.getByRole("heading", { name: "It is only you here" }),
    ).toBeVisible();
    // Leaving would leave nobody: refused, with the reason.
    await userEvent.click(
      canvas.getByRole("button", { name: "Actions for Ada Lovelace" }),
    );
    await userEvent.click(
      await within(document.body).findByRole("menuitem", {
        name: "Leave team",
      }),
    );
    await expect(
      await canvas.findByText(/Ada Lovelace is the only owner/),
    ).toBeVisible();
    // The audit runs when this ends: a menu that is still closing keeps its focus
    // guards in the document.
    await waitFor(() =>
      expect(within(document.body).queryByRole("menu")).not.toBeInTheDocument(),
    );
  },
};

/** Behaviour check, not a usage example. With every seat taken, inviting explains. */
export const WithEverySeatTaken: Story = {
  args: {
    initialMembers: Array.from({ length: 10 }, (_, index) => ({
      id: `m${index}`,
      name: index === 0 ? "Ada Lovelace" : `Teammate ${index}`,
      email: `teammate${index}@example.com`,
      role: index === 0 ? ("owner" as const) : ("member" as const),
      status: "active" as const,
      lastActive: "Today",
      you: index === 0,
    })),
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await loaded(canvasElement);
    await userEvent.click(
      canvas.getByRole("button", { name: "Invite people" }),
    );
    const dialog = within(
      await within(document.body).findByRole("dialog", {
        name: "Invite people",
      }),
    );
    await waitFor(() =>
      expect(dialog.getByText("Every seat is taken")).toBeVisible(),
    );
    await expect(dialog.queryByLabelText("Email")).not.toBeInTheDocument();
    await userEvent.click(dialog.getByRole("button", { name: "Got it" }));
    await waitFor(() =>
      expect(
        within(document.body).queryByRole("dialog", { name: "Invite people" }),
      ).not.toBeInTheDocument(),
    );
  },
};

/** Behaviour check, not a usage example. */
export const FitsAPhone: Story = {
  globals: { viewport: { value: "mobile1" } },
  play: async ({ canvasElement }) => {
    await loaded(canvasElement);
    await expectNoHorizontalScroll();
  },
};
