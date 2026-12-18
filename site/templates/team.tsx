import {
  Alert,
  AlertDescription,
  AlertTitle,
  Avatar,
  AvatarFallback,
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Code,
  ConfirmProvider,
  DataTable,
  type DataTableColumn,
  Dialog,
  DialogClose,
  DialogCloseButton,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  EmptyState,
  EmptyStateActions,
  EmptyStateDescription,
  EmptyStateIcon,
  EmptyStateTitle,
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
  Form,
  Input,
  PageHeader,
  PageHeaderActions,
  PageHeaderContent,
  PageHeaderDescription,
  PageHeaderTitle,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  ToastProvider,
  useConfirm,
  useToast,
} from "@galarap/ui";
import { useEffect, useMemo, useState } from "react";

import { PlusGlyph, UsersGlyph } from "../glyphs.js";

/* Stand-ins for your API. Inviting the address below fails, to show that state. */
const FAILING_EMAIL = "offline@example.com";
const SEATS = 10;
const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const ROLES = {
  owner: "Owner",
  admin: "Admin",
  member: "Member",
  viewer: "Viewer",
} as const;
type Role = keyof typeof ROLES;
const isRole = (value: unknown): value is Role =>
  typeof value === "string" && value in ROLES;

/** What each role may do, in the order the table below shows it. */
const PERMISSIONS = [
  { name: "View projects", roles: ["owner", "admin", "member", "viewer"] },
  { name: "Create and edit projects", roles: ["owner", "admin", "member"] },
  { name: "Invite and remove people", roles: ["owner", "admin"] },
  { name: "Change billing and delete the team", roles: ["owner"] },
] as const;

interface Member {
  id: string;
  name: string;
  email: string;
  role: Role;
  /** `invited` until they accept: they hold a seat but have never signed in. */
  status: "active" | "invited";
  lastActive: string;
  you?: boolean;
}

const MEMBERS: readonly Member[] = [
  {
    id: "m1",
    name: "Ada Lovelace",
    email: "ada@example.com",
    role: "owner",
    status: "active",
    lastActive: "Today",
    you: true,
  },
  {
    id: "m2",
    name: "Alan Turing",
    email: "alan@example.com",
    role: "admin",
    status: "active",
    lastActive: "Yesterday",
  },
  {
    id: "m3",
    name: "Grace Hopper",
    email: "grace@example.com",
    role: "member",
    status: "active",
    lastActive: "3 days ago",
  },
  {
    id: "m4",
    name: "Edsger Dijkstra",
    email: "edsger@example.com",
    role: "viewer",
    status: "active",
    lastActive: "2 weeks ago",
  },
  {
    id: "m5",
    name: "barbara@example.com",
    email: "barbara@example.com",
    role: "member",
    status: "invited",
    lastActive: "Never",
  },
];

const initials = (name: string) =>
  name
    .split(/[\s@.]+/)
    .slice(0, 2)
    .map((word) => word.charAt(0).toUpperCase())
    .join("");

/**
 * Who is on the team and what each of them may do. Roles change in place, people are
 * invited from a dialog and removed after a confirmation, and an invitation that has
 * not been accepted can be sent again or revoked.
 *
 * The rules a real team has are here too: a team keeps at least one owner, an address
 * cannot be invited twice, there are only so many seats, and a request can fail.
 */
export function TeamPage({
  initialMembers = MEMBERS,
}: {
  initialMembers?: readonly Member[];
}) {
  return (
    <ToastProvider>
      <ConfirmProvider>
        <Team initialMembers={initialMembers} />
      </ConfirmProvider>
    </ToastProvider>
  );
}

function Team({ initialMembers }: { initialMembers: readonly Member[] }) {
  const [members, setMembers] = useState(initialMembers);
  const [loading, setLoading] = useState(true);
  const [inviting, setInviting] = useState(false);
  /* What was refused and why, until it is dismissed or the next thing works. */
  const [refused, setRefused] = useState<string | null>(null);
  const confirm = useConfirm();
  const toast = useToast();

  useEffect(() => {
    let current = true;
    void wait(500).then(() => {
      if (current) setLoading(false);
    });
    return () => {
      current = false;
    };
  }, []);

  const columns = useMemo<DataTableColumn<Member>[]>(() => {
    const owners = members.filter((member) => member.role === "owner").length;
    const lastOwner = (member: Member) =>
      member.role === "owner" && owners === 1;

    function changeRole(member: Member, role: Role) {
      if (lastOwner(member)) {
        setRefused(
          `${member.name} is the only owner. Make someone else an owner first.`,
        );
        return;
      }
      setRefused(null);
      setMembers((all) =>
        all.map((other) =>
          other.id === member.id ? { ...other, role } : other,
        ),
      );
      toast.add({ title: `${member.name} is now ${ROLES[role]}` });
    }

    async function remove(member: Member) {
      if (lastOwner(member)) {
        setRefused(
          `${member.name} is the only owner. Make someone else an owner first.`,
        );
        return;
      }
      const invited = member.status === "invited";
      const ok = await confirm({
        title: invited
          ? `Revoke the invitation to ${member.email}?`
          : `Remove ${member.name} from the team?`,
        description: invited
          ? "The link in their email stops working. You can invite them again."
          : "They lose access to every project at once. Their work stays.",
        confirmLabel: invited ? "Revoke invitation" : "Remove",
        destructive: true,
      });
      if (!ok) return;
      setRefused(null);
      setMembers((all) => all.filter((other) => other.id !== member.id));
      toast.add({
        title: invited
          ? `Revoked the invitation to ${member.email}`
          : `Removed ${member.name}`,
      });
    }

    return [
      {
        id: "member",
        header: "Member",
        accessor: (member) => `${member.name} ${member.email}`,
        cell: (member) => (
          <span className="flex min-w-0 items-center gap-3">
            <Avatar className="size-8 text-(length:--ui-text-xs)">
              <AvatarFallback>{initials(member.name)}</AvatarFallback>
            </Avatar>
            <span className="flex min-w-0 flex-col">
              <span className="flex items-center gap-2 font-medium">
                <span className="truncate">{member.name}</span>
                {member.you ? <Badge variant="outline">You</Badge> : null}
              </span>
              {member.status === "active" ? (
                <span className="truncate text-fg-muted">{member.email}</span>
              ) : null}
            </span>
          </span>
        ),
      },
      {
        id: "role",
        header: "Role",
        accessor: (member) => ROLES[member.role],
        cell: (member) => (
          <Select
            items={ROLES}
            value={member.role}
            onValueChange={(role) => {
              if (isRole(role) && role !== member.role)
                changeRole(member, role);
            }}
          >
            <SelectTrigger
              size="sm"
              className="w-28"
              aria-label={`Role of ${member.name}`}
            />
            <SelectContent>
              {Object.entries(ROLES).map(([role, label]) => (
                <SelectItem key={role} value={role}>
                  {label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        ),
      },
      {
        id: "status",
        header: "Status",
        accessor: (member) => member.status,
        headerClassName: "max-md:hidden",
        cellClassName: "max-md:hidden",
        cell: (member) =>
          member.status === "active" ? (
            <Badge appearance="soft" variant="success">
              Active
            </Badge>
          ) : (
            <Badge appearance="soft" variant="warning">
              Invited
            </Badge>
          ),
      },
      {
        id: "lastActive",
        header: "Last active",
        accessor: (member) => member.lastActive,
        sortable: false,
        headerClassName: "max-md:hidden",
        cellClassName: "max-md:hidden whitespace-nowrap text-fg-muted",
      },
      {
        id: "actions",
        header: <span className="sr-only">Actions</span>,
        accessor: () => null,
        sortable: false,
        searchable: false,
        align: "end",
        cell: (member) => (
          <DropdownMenu>
            <DropdownMenuTrigger
              render={
                <Button
                  variant="ghost"
                  size="icon-sm"
                  aria-label={`Actions for ${member.name}`}
                >
                  <span aria-hidden>⋯</span>
                </Button>
              }
            />
            <DropdownMenuContent positionerProps={{ align: "end" }}>
              {member.status === "invited" ? (
                <DropdownMenuItem
                  onClick={() =>
                    toast.add({
                      title: `Sent the invitation to ${member.email} again`,
                    })
                  }
                >
                  Resend invitation
                </DropdownMenuItem>
              ) : null}
              <DropdownMenuItem
                className="text-danger"
                onClick={() => void remove(member)}
              >
                {member.status === "invited"
                  ? "Revoke invitation"
                  : member.you
                    ? "Leave team"
                    : "Remove from team"}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        ),
      },
    ];
  }, [members, confirm, toast]);

  const full = members.length >= SEATS;
  const invite = (
    <Button onClick={() => setInviting(true)}>
      <PlusGlyph className="size-4" />
      Invite people
    </Button>
  );

  return (
    <main className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-4 py-10 md:px-6">
      <PageHeader>
        <PageHeaderContent>
          <PageHeaderTitle>Team</PageHeaderTitle>
          <PageHeaderDescription>
            {members.length} of {SEATS} seats used. Invitations hold a seat
            until they are accepted or revoked.
          </PageHeaderDescription>
        </PageHeaderContent>
        <PageHeaderActions>{invite}</PageHeaderActions>
      </PageHeader>

      {refused ? (
        <Alert variant="warning" onDismiss={() => setRefused(null)}>
          <AlertTitle>That would leave the team without an owner</AlertTitle>
          <AlertDescription>{refused}</AlertDescription>
        </Alert>
      ) : null}

      <DataTable
        data={members}
        columns={columns}
        getRowId={(member) => member.id}
        caption="Team members"
        captionHidden
        loading={loading}
        loadingRowCount={5}
        searchable
        searchLabel="Search people"
        searchPlaceholder="Search by name or email…"
        noResultsMessage="Nobody on the team matches that search."
      />

      {/* A team of one is the empty state of this page: there is always you. */}
      {!loading && members.length === 1 ? (
        <EmptyState className="rounded-(--ui-radius-lg) border border-dashed border-border-strong">
          <EmptyStateIcon>
            <UsersGlyph />
          </EmptyStateIcon>
          <EmptyStateTitle>It is only you here</EmptyStateTitle>
          <EmptyStateDescription>
            Invite the people you work with. They join with the role you pick.
          </EmptyStateDescription>
          <EmptyStateActions>{invite}</EmptyStateActions>
        </EmptyState>
      ) : null}

      <Card>
        <CardHeader>
          <CardTitle level={2}>What each role can do</CardTitle>
          <CardDescription>
            A role is the most someone may do; a project can give them less.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table
            containerProps={{
              tabIndex: 0,
              role: "region",
              "aria-label": "What each role can do",
            }}
          >
            <TableCaption className="sr-only">
              What each role can do
            </TableCaption>
            <TableHeader>
              <TableRow>
                <TableHead>Permission</TableHead>
                {Object.values(ROLES).map((label) => (
                  <TableHead key={label} className="text-center">
                    {label}
                  </TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              {PERMISSIONS.map((permission) => (
                <TableRow key={permission.name}>
                  <TableHead scope="row" className="text-fg">
                    {permission.name}
                  </TableHead>
                  {(Object.keys(ROLES) as Role[]).map((role) => {
                    const allowed = (
                      permission.roles as readonly Role[]
                    ).includes(role);
                    return (
                      <TableCell key={role} className="text-center">
                        <span aria-hidden>{allowed ? "✓" : "—"}</span>
                        <span className="sr-only">
                          {allowed ? "Yes" : "No"}
                        </span>
                      </TableCell>
                    );
                  })}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <InviteDialog
        open={inviting}
        full={full}
        taken={(email) => members.some((member) => member.email === email)}
        onClose={() => setInviting(false)}
        onInvited={(email, role) => {
          setMembers((all) => [
            ...all,
            {
              id: crypto.randomUUID(),
              name: email,
              email,
              role,
              status: "invited",
              lastActive: "Never",
            },
          ]);
          toast.add({ title: `Invitation sent to ${email}` });
          setInviting(false);
        }}
      />
    </main>
  );
}

function InviteDialog({
  open,
  full,
  taken,
  onClose,
  onInvited,
}: {
  open: boolean;
  full: boolean;
  taken: (email: string) => boolean;
  onClose: () => void;
  onInvited: (email: string, role: Role) => void;
}) {
  const [pending, setPending] = useState(false);
  const [failed, setFailed] = useState(false);

  async function submit(values: Record<string, unknown>) {
    const email = String(values.email).trim().toLowerCase();
    setPending(true);
    setFailed(false);
    await wait(400);
    setPending(false);
    if (email === FAILING_EMAIL) setFailed(true);
    else onInvited(email, isRole(values.role) ? values.role : "member");
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        if (next) return;
        setFailed(false);
        onClose();
      }}
    >
      <DialogContent>
        <DialogCloseButton />
        <DialogHeader>
          <DialogTitle>Invite people</DialogTitle>
          <DialogDescription>
            They get an email with a link that works for seven days.
          </DialogDescription>
        </DialogHeader>
        {full ? (
          <>
            <Alert variant="warning">
              <AlertTitle>Every seat is taken</AlertTitle>
              <AlertDescription>
                Remove someone or revoke an invitation to free a seat, or add
                seats from billing.
              </AlertDescription>
            </Alert>
            <DialogFooter>
              <DialogClose render={<Button>Got it</Button>} />
            </DialogFooter>
          </>
        ) : (
          <Form
            className="flex flex-col gap-4"
            onFormSubmit={(values) => void submit(values)}
          >
            {failed ? (
              <Alert variant="danger">
                <AlertTitle>We could not send the invitation</AlertTitle>
                <AlertDescription>
                  The request did not go through. Nobody was added; try again.
                </AlertDescription>
              </Alert>
            ) : null}
            <Field
              name="email"
              /* A rule the browser cannot know: it comes from the team, not the field. */
              validate={(value) =>
                typeof value === "string" && taken(value.trim().toLowerCase())
                  ? "They are already on the team, or already invited."
                  : null
              }
            >
              <FieldLabel>Email</FieldLabel>
              <Input type="email" required placeholder="name@company.com" />
              <FieldDescription>
                Try <Code>{FAILING_EMAIL}</Code> to see a request fail.
              </FieldDescription>
              <FieldError match="valueMissing">Enter an email.</FieldError>
              <FieldError match="typeMismatch">
                That does not look like an email address.
              </FieldError>
              <FieldError match="customError" />
            </Field>
            <Field name="role">
              <FieldLabel>Role</FieldLabel>
              <Select defaultValue="member" items={ROLES}>
                <SelectTrigger />
                <SelectContent>
                  {Object.entries(ROLES).map(([role, label]) => (
                    <SelectItem key={role} value={role}>
                      {label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>
            <DialogFooter>
              <DialogClose render={<Button variant="ghost">Cancel</Button>} />
              <Button type="submit" loading={pending}>
                Send invitation
              </Button>
            </DialogFooter>
          </Form>
        )}
      </DialogContent>
    </Dialog>
  );
}
