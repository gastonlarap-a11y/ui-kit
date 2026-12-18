import {
  Badge,
  Button,
  ConfirmProvider,
  DataTable,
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
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  EmptyState,
  EmptyStateActions,
  EmptyStateDescription,
  EmptyStateIcon,
  EmptyStateTitle,
  Field,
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
  ToastProvider,
  useConfirm,
  useToast,
  type DataTableColumn,
} from "@galarap/ui";
import { useMemo, useState } from "react";

import { FolderGlyph, PlusGlyph } from "../glyphs.js";

export type ProjectStatus = "active" | "paused" | "archived";

export interface Project {
  id: string;
  name: string;
  owner: string;
  status: ProjectStatus;
  updated: string;
}

export const SAMPLE_PROJECTS: Project[] = [
  {
    id: "p1",
    name: "Marketing site",
    owner: "Ada Lovelace",
    status: "active",
    updated: "2026-12-08",
  },
  {
    id: "p2",
    name: "Billing service",
    owner: "Alan Turing",
    status: "active",
    updated: "2026-12-05",
  },
  {
    id: "p3",
    name: "Mobile app",
    owner: "Grace Hopper",
    status: "paused",
    updated: "2026-11-28",
  },
  {
    id: "p4",
    name: "Data warehouse",
    owner: "Edsger Dijkstra",
    status: "active",
    updated: "2026-11-20",
  },
  {
    id: "p5",
    name: "Legacy CRM",
    owner: "Barbara Liskov",
    status: "archived",
    updated: "2026-10-02",
  },
  {
    id: "p6",
    name: "Docs portal",
    owner: "Ada Lovelace",
    status: "active",
    updated: "2026-09-14",
  },
];

const STATUS_BADGE = {
  active: "success",
  paused: "warning",
  archived: "neutral",
} as const;

const STATUS_LABEL: Record<ProjectStatus, string> = {
  active: "Active",
  paused: "Paused",
  archived: "Archived",
};

type Editing = { mode: "create" } | { mode: "edit"; project: Project } | null;

/**
 * A list you can search, page through, add to, edit and delete from. Deleting asks
 * first; every change confirms with a toast; with nothing in it, the table says so and
 * offers the first step.
 */
export function ProjectsPage({
  initialProjects = SAMPLE_PROJECTS,
}: {
  initialProjects?: Project[];
}) {
  return (
    <ToastProvider>
      <ConfirmProvider>
        <Projects initialProjects={initialProjects} />
      </ConfirmProvider>
    </ToastProvider>
  );
}

function Projects({ initialProjects }: { initialProjects: Project[] }) {
  const [projects, setProjects] = useState(initialProjects);
  const [editing, setEditing] = useState<Editing>(null);
  const confirm = useConfirm();
  const toast = useToast();

  /* Memoised: a fresh columns array on every render would re-sort the table each time. */
  const columns = useMemo<DataTableColumn<Project>[]>(() => {
    async function remove(project: Project) {
      const ok = await confirm({
        title: `Delete “${project.name}”?`,
        description:
          "The project and its deployments are removed for everyone. This cannot be undone.",
        confirmLabel: "Delete project",
        destructive: true,
      });
      if (!ok) return;
      setProjects((all) => all.filter((x) => x.id !== project.id));
      toast.add({ title: `Deleted “${project.name}”` });
    }

    return [
      {
        id: "name",
        header: "Project",
        accessor: (p) => p.name,
        cell: (p) => <span className="font-medium">{p.name}</span>,
      },
      { id: "owner", header: "Owner", accessor: (p) => p.owner },
      {
        id: "status",
        header: "Status",
        accessor: (p) => STATUS_LABEL[p.status],
        cell: (p) => (
          <Badge variant={STATUS_BADGE[p.status]}>
            {STATUS_LABEL[p.status]}
          </Badge>
        ),
      },
      {
        id: "updated",
        header: "Updated",
        accessor: (p) => p.updated,
        cellClassName: "tabular-nums text-fg-muted whitespace-nowrap",
      },
      {
        id: "actions",
        header: <span className="sr-only">Actions</span>,
        accessor: () => null,
        sortable: false,
        searchable: false,
        align: "end",
        cell: (p) => (
          <DropdownMenu>
            <DropdownMenuTrigger
              render={
                <Button
                  variant="ghost"
                  size="icon-sm"
                  aria-label={`Actions for ${p.name}`}
                >
                  <span aria-hidden>⋯</span>
                </Button>
              }
            />
            <DropdownMenuContent>
              <DropdownMenuItem
                onClick={() => setEditing({ mode: "edit", project: p })}
              >
                Edit
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                className="text-danger"
                onClick={() => void remove(p)}
              >
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        ),
      },
    ];
  }, [confirm, toast]);

  const create = (
    <Button onClick={() => setEditing({ mode: "create" })}>
      <PlusGlyph className="size-4" />
      New project
    </Button>
  );

  return (
    <main className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-4 py-10 md:px-6">
      <PageHeader>
        <PageHeaderContent>
          <PageHeaderTitle>Projects</PageHeaderTitle>
          <PageHeaderDescription>
            Everything your team is building, and who owns it.
          </PageHeaderDescription>
        </PageHeaderContent>
        <PageHeaderActions>{create}</PageHeaderActions>
      </PageHeader>

      <DataTable
        data={projects}
        columns={columns}
        getRowId={(p) => p.id}
        caption="Projects"
        captionHidden
        searchable
        searchLabel="Search projects"
        searchPlaceholder="Search projects…"
        paginated
        defaultPageSize={5}
        emptyMessage={
          <EmptyState className="py-8">
            <EmptyStateIcon>
              <FolderGlyph />
            </EmptyStateIcon>
            <EmptyStateTitle>No projects yet</EmptyStateTitle>
            <EmptyStateDescription>
              Create one to start deploying.
            </EmptyStateDescription>
            <EmptyStateActions>{create}</EmptyStateActions>
          </EmptyState>
        }
        noResultsMessage="No project matches that search."
      />

      <ProjectDialog
        editing={editing}
        onClose={() => setEditing(null)}
        onSave={(values) => {
          if (editing?.mode === "edit") {
            const id = editing.project.id;
            setProjects((all) =>
              all.map((p) => (p.id === id ? { ...p, ...values } : p)),
            );
            toast.add({ title: `Saved “${values.name}”` });
          } else {
            setProjects((all) => [
              {
                id: crypto.randomUUID(),
                owner: "You",
                updated: new Date().toISOString().slice(0, 10),
                ...values,
              },
              ...all,
            ]);
            toast.add({ title: `Created “${values.name}”` });
          }
          setEditing(null);
        }}
      />
    </main>
  );
}

function ProjectDialog({
  editing,
  onClose,
  onSave,
}: {
  editing: Editing;
  onClose: () => void;
  onSave: (values: { name: string; status: ProjectStatus }) => void;
}) {
  const project = editing?.mode === "edit" ? editing.project : undefined;

  return (
    <Dialog
      open={editing !== null}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <DialogContent>
        <DialogCloseButton />
        <DialogHeader>
          <DialogTitle>{project ? "Edit project" : "New project"}</DialogTitle>
          <DialogDescription>
            {project
              ? "Changes apply as soon as you save."
              : "You can change the name and status later."}
          </DialogDescription>
        </DialogHeader>
        <Form
          /* Remount per project, so the fields start from the right values. */
          key={project?.id ?? "new"}
          className="flex flex-col gap-4"
          onFormSubmit={(values) =>
            onSave({
              name: String(values.name).trim(),
              status: (values.status as ProjectStatus | undefined) ?? "active",
            })
          }
        >
          <Field name="name">
            <FieldLabel>Name</FieldLabel>
            <Input
              required
              defaultValue={project?.name}
              placeholder="e.g. Marketing site"
            />
            <FieldError match="valueMissing">
              Give the project a name.
            </FieldError>
          </Field>
          <Field name="status">
            <FieldLabel>Status</FieldLabel>
            <Select
              defaultValue={project?.status ?? "active"}
              items={STATUS_LABEL}
            >
              <SelectTrigger />
              <SelectContent>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="paused">Paused</SelectItem>
                <SelectItem value="archived">Archived</SelectItem>
              </SelectContent>
            </Select>
          </Field>
          <DialogFooter>
            <DialogClose render={<Button variant="ghost">Cancel</Button>} />
            <Button type="submit">
              {project ? "Save changes" : "Create project"}
            </Button>
          </DialogFooter>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
