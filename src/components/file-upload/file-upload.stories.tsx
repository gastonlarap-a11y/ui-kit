import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import {
  expect,
  fireEvent,
  fn,
  userEvent,
  waitFor,
  within,
} from "storybook/test";

import { classNameArgType } from "../../../.storybook/arg-types.js";
import {
  expectSchemesDiffer,
  readPerBrand,
  ThemeMatrixGrid,
} from "../../../.storybook/theme-matrix.js";
import {
  FileUpload,
  type FileRejection,
  type FileUploadProps,
} from "./file-upload.js";

const meta = {
  title: "Molecules/FileUpload",
  component: FileUpload,
  argTypes: { className: classNameArgType },
  args: { className: "w-80" },
} satisfies Meta<typeof FileUpload>;

export default meta;
type Story = StoryObj<typeof meta>;

const file = (name: string, type: string, bytes = 1536) =>
  new File([new Uint8Array(bytes)], name, { type, lastModified: 0 });

/**
 * What the system's picker does when a reader confirms it: the input holds the chosen
 * files and says it changed. A real `DataTransfer`, so the input is the browser's own.
 */
async function choose(input: HTMLInputElement, ...files: File[]) {
  const transfer = new DataTransfer();
  for (const chosen of files) transfer.items.add(chosen);
  input.files = transfer.files;
  await fireEvent.change(input);
}

/**
 * What the browser sends while files are dragged over an element and when they are let
 * go: a real `DragEvent` carrying a real `DataTransfer`.
 */
function drag(type: "dragover" | "drop", zone: Element, ...files: File[]) {
  const dataTransfer = new DataTransfer();
  for (const dragged of files) dataTransfer.items.add(dragged);
  zone.dispatchEvent(
    new DragEvent(type, { bubbles: true, cancelable: true, dataTransfer }),
  );
}

const drop = (zone: Element, ...files: File[]) => drag("drop", zone, ...files);

const zoneOf = (canvasElement: HTMLElement) => {
  const zone = canvasElement.querySelector(
    '[data-slot="file-upload-dropzone"]',
  );
  if (!zone) throw new Error("no drop zone");
  return zone;
};

const names = (canvasElement: HTMLElement) =>
  [...canvasElement.querySelectorAll('[data-slot="file-upload-item"]')].map(
    (item) => item.firstElementChild?.textContent,
  );

export const Default: Story = {
  args: { multiple: true, onValueChange: fn() },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    // A real file input, named by the prompt, and nothing listed until something is chosen.
    const input = canvas.getByLabelText<HTMLInputElement>(
      "Drop files here, or click to browse",
    );
    await expect(input).toHaveAttribute("type", "file");
    await expect(canvas.queryByRole("list")).toBeNull();

    await choose(input, file("report.pdf", "application/pdf", 2_400_000));
    const list = await canvas.findByRole("list", { name: "Selected files" });
    await expect(names(canvasElement)).toEqual(["report.pdf"]);
    await expect(list).toHaveTextContent(/2[.,]4\s?MB/);

    // With `multiple`, a second choice adds to the list; the same file twice does not.
    await choose(
      input,
      file("photo.png", "image/png"),
      file("report.pdf", "application/pdf", 2_400_000),
    );
    await expect(names(canvasElement)).toEqual(["report.pdf", "photo.png"]);
    await expect(args.onValueChange).toHaveBeenCalledTimes(2);

    await userEvent.click(
      canvas.getByRole("button", { name: "Remove report.pdf" }),
    );
    await expect(names(canvasElement)).toEqual(["photo.png"]);
    await expect(args.onValueChange).toHaveBeenLastCalledWith([
      expect.objectContaining({ name: "photo.png" }),
    ]);
  },
};

/**
 * A drop is not filtered by the browser, so the component is what refuses: a type
 * `accept` does not list and a file over `maxSize` stay out, and the caller is told why.
 */
export const RefusesWhatItDoesNotTake: Story = {
  args: {
    multiple: true,
    accept: "image/*,.pdf",
    maxSize: 5_000_000,
    description: "Images or PDF, up to 5 MB each.",
    onReject: fn(),
  },
  play: async ({ canvasElement, args }) => {
    const zone = zoneOf(canvasElement);

    // The zone says a drop is welcome while something is held over it.
    drag("dragover", zone, file("photo.PNG", "image/png"));
    await waitFor(() => expect(zone).toHaveAttribute("data-dragging"));

    drop(
      zone,
      file("photo.PNG", "image/png"),
      file("contract.pdf", ""),
      file("notes.txt", "text/plain"),
      file("film.png", "image/png", 6_000_000),
    );
    // By MIME family, and by extension whatever its case or its missing type.
    await waitFor(() =>
      expect(names(canvasElement)).toEqual(["photo.PNG", "contract.pdf"]),
    );
    await expect(zone).not.toHaveAttribute("data-dragging");
    const [refused] = (args.onReject as ReturnType<typeof fn>).mock.calls.at(
      -1,
    ) as [FileRejection[]];
    await expect(
      refused.map((rejection) => [rejection.file.name, rejection.reason]),
    ).toEqual([
      ["notes.txt", "type"],
      ["film.png", "size"],
    ]);
  },
};

/** Without `multiple` the field holds one file: a new one replaces it, a second is refused. */
export const OneFileReplacesTheLast: Story = {
  args: { onReject: fn(), children: "Drop your avatar, or click to browse" },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByLabelText<HTMLInputElement>(
      "Drop your avatar, or click to browse",
    );
    await choose(input, file("one.png", "image/png"));
    await expect(names(canvasElement)).toEqual(["one.png"]);
    drop(
      zoneOf(canvasElement),
      file("two.png", "image/png"),
      file("three.png", "image/png"),
    );
    await waitFor(() => expect(names(canvasElement)).toEqual(["two.png"]));
    await expect(args.onReject).toHaveBeenLastCalledWith([
      expect.objectContaining({ reason: "count" }),
    ]);
  },
};

/**
 * Behaviour check, not a usage example.
 *
 * The native input holds exactly the files that are listed — dropped ones included, a
 * removed one excluded — so a plain form post sends them under `name`.
 */
export const SubmitsWhatIsListed: Story = {
  args: { multiple: true, name: "attachments" },
  render: (args) => (
    <form aria-label="Upload">
      <FileUpload {...args} />
    </form>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const form = canvas.getByRole<HTMLFormElement>("form");
    const sent = () =>
      new FormData(form)
        .getAll("attachments")
        .filter(
          (entry): entry is File => entry instanceof File && entry.name !== "",
        )
        .map((entry) => entry.name);

    drop(
      zoneOf(canvasElement),
      file("a.txt", "text/plain"),
      file("b.txt", "text/plain"),
    );
    await canvas.findByRole("list");
    await expect(sent()).toEqual(["a.txt", "b.txt"]);

    await userEvent.click(canvas.getByRole("button", { name: "Remove a.txt" }));
    await expect(names(canvasElement)).toEqual(["b.txt"]);
    await expect(sent()).toEqual(["b.txt"]);
  },
};

/**
 * Behaviour check, not a usage example.
 *
 * The keyboard reaches the input, which is out of sight: the zone is what draws the
 * focus ring. Then the remove buttons, in order.
 */
export const KeyboardReachesIt: Story = {
  args: { multiple: true, defaultValue: [file("a.txt", "text/plain")] },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.tab();
    await expect(
      canvas.getByLabelText("Drop files here, or click to browse"),
    ).toHaveFocus();
    const ring = getComputedStyle(zoneOf(canvasElement));
    await expect(ring.outlineStyle).toBe("solid");
    await expect(ring.outlineWidth).not.toBe("0px");

    await userEvent.tab();
    await expect(
      canvas.getByRole("button", { name: "Remove a.txt" }),
    ).toHaveFocus();
  },
};

function DisabledAndInvalidPair(args: FileUploadProps) {
  const [files, setFiles] = useState([file("kept.txt", "text/plain")]);
  return (
    <div className="flex flex-col gap-4">
      <FileUpload
        {...args}
        disabled
        value={files}
        onValueChange={setFiles}
        aria-label="Disabled upload"
      />
      <FileUpload {...args} invalid aria-label="Invalid upload" />
    </div>
  );
}

/** Disabled takes nothing — not a drop, not a removal; invalid says so on the input. */
export const DisabledAndInvalid: Story = {
  render: (args) => <DisabledAndInvalidPair {...args} />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const [disabled, invalid] = [
      ...canvasElement.querySelectorAll('[data-slot="file-upload-dropzone"]'),
    ];
    if (!disabled || !invalid) throw new Error("two drop zones expected");

    await expect(canvas.getByLabelText("Disabled upload")).toBeDisabled();
    drop(disabled, file("late.txt", "text/plain"));
    // Nothing to wait for: a refused drop changes nothing, now or a frame later.
    await new Promise((resolve) => requestAnimationFrame(resolve));
    await expect(names(canvasElement)).toEqual(["kept.txt"]);
    await expect(
      canvas.getByRole("button", { name: "Remove kept.txt" }),
    ).toBeDisabled();

    await expect(canvas.getByLabelText("Invalid upload")).toHaveAttribute(
      "aria-invalid",
      "true",
    );
    await expect(getComputedStyle(invalid).borderColor).not.toBe(
      getComputedStyle(disabled).borderColor,
    );
  },
};

export const ThemeMatrix: Story = {
  render: () => (
    <ThemeMatrixGrid>
      {(brand, scheme) => (
        <FileUpload
          className="w-64"
          multiple
          defaultValue={[file(`${scheme}-${brand}.pdf`, "application/pdf")]}
          listLabel={`${scheme} ${brand} files`}
          description="PDF, up to 5 MB."
        >
          {`Drop files for ${scheme} ${brand}`}
        </FileUpload>
      )}
    </ThemeMatrixGrid>
  ),
  play: async ({ canvasElement }) => {
    const zone = (cell: HTMLElement) => {
      const found = cell.querySelector('[data-slot="file-upload-dropzone"]');
      if (!found) throw new Error("no drop zone in the cell");
      return found;
    };
    // The dashed boundary is tinted by the brand in both schemes.
    for (const scheme of ["light", "dark"] as const) {
      const borders = readPerBrand(
        canvasElement,
        scheme,
        zone,
        "borderTopColor",
      );
      await expect(new Set(borders).size).toBe(3);
    }
    await expectSchemesDiffer(canvasElement);
  },
};
