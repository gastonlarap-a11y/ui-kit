"use client";

import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type DragEvent,
  type InputHTMLAttributes,
  type ReactNode,
  type Ref,
} from "react";

import { cn } from "../../lib/cn.js";
import { UploadIcon, XIcon } from "../../lib/icons.js";

/** Why a file was refused: its type, its size, or one more than a single-file field takes. */
export type FileRejectionReason = "type" | "size" | "count";

export interface FileRejection {
  file: File;
  reason: FileRejectionReason;
}

export interface FileUploadProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "type" | "value" | "defaultValue" | "onChange" | "children" | "size"
> {
  /** The chosen files. Use when controlled, with `onValueChange`. */
  value?: readonly File[];
  /** The files chosen at first. Use when uncontrolled. */
  defaultValue?: readonly File[];
  /** Called with the whole list whenever a file is added or removed. */
  onValueChange?: (files: File[]) => void;
  /**
   * Which files are taken, as the native attribute writes it: extensions (`.pdf`), MIME
   * types (`image/png`) or a family (`image/*`), separated by commas. The picker
   * filters by it; a drop does not, so a dropped file that does not match is refused.
   */
  accept?: string;
  /** Takes more than one file: each choice adds to the list instead of replacing it. */
  multiple?: boolean;
  /** The largest file taken, in bytes. A larger one is refused. */
  maxSize?: number;
  /**
   * Called with the files that were refused and why: `"type"` for one `accept` does not
   * list, `"size"` for one over `maxSize`, `"count"` for a second file where `multiple`
   * is off. Say it to the user: the component refuses, it does not explain.
   */
  onReject?: (rejections: FileRejection[]) => void;
  /** Marks the field as invalid: the boundary turns to the danger colour. */
  invalid?: boolean;
  /** The prompt inside the drop zone. Defaults to `"Drop files here, or click to browse"`. */
  children?: ReactNode;
  /** A line under the prompt for what is accepted: types, size, how many. */
  description?: ReactNode;
  /** Accessible name of the list of chosen files. Defaults to `"Selected files"`. */
  listLabel?: string;
  /** Accessible name of a file's remove button. Defaults to `Remove <name>`. */
  removeLabel?: (file: File) => string;
  /** Styles the root, which stacks the drop zone and the list. */
  className?: string;
  ref?: Ref<HTMLInputElement>;
}

/** Whether `accept` lists the file, read the way the browser's picker reads it. */
function accepts(file: File, accept: string | undefined): boolean {
  if (!accept?.trim()) return true;
  const name = file.name.toLowerCase();
  const type = file.type.toLowerCase();
  return accept
    .split(",")
    .map((token) => token.trim().toLowerCase())
    .filter(Boolean)
    .some((token) =>
      token.startsWith(".")
        ? name.endsWith(token)
        : token.endsWith("/*")
          ? type.startsWith(token.slice(0, -1))
          : type === token,
    );
}

const sameFile = (a: File, b: File) =>
  a.name === b.name && a.size === b.size && a.lastModified === b.lastModified;

function assignRef<T>(ref: Ref<T> | undefined, value: T | null) {
  if (typeof ref === "function") ref(value);
  else if (ref) ref.current = value;
}

/**
 * Choose files by dropping them or from the system's picker, and see what was chosen.
 * Underneath it is a native file input, so the keyboard, the screen reader and a plain
 * form post all work as they do for one: the input holds exactly the files listed,
 * dropped ones included, and submits them under `name`.
 *
 * The files are yours to upload: the component collects them, refuses what `accept`,
 * `maxSize` and `multiple` rule out, and reports both. Uncontrolled by default; pass
 * `value` with `onValueChange` to own the list.
 *
 * The prompt names the field. Give it `aria-labelledby` when a heading or a label
 * outside it already does.
 *
 * @example
 * <FileUpload
 *   name="attachments"
 *   multiple
 *   accept="image/*,.pdf"
 *   maxSize={5 * 1024 * 1024}
 *   description="Images or PDF, up to 5 MB each."
 *   onReject={(refused) => toast.add({ title: `${refused.length} not added` })}
 * />
 */
export function FileUpload({
  value,
  defaultValue,
  onValueChange,
  accept,
  multiple = false,
  maxSize,
  onReject,
  invalid = false,
  disabled = false,
  children,
  description,
  listLabel = "Selected files",
  removeLabel = (file) => `Remove ${file.name}`,
  className,
  ref,
  ...props
}: FileUploadProps) {
  const [own, setOwn] = useState<readonly File[]>(defaultValue ?? []);
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const files = value ?? own;

  /* The native input is what a form submits, and only a script can put a dropped file
     in it or take one out: it is kept holding exactly the list that is shown. */
  useEffect(() => {
    const input = inputRef.current;
    if (!input) return;
    const transfer = new DataTransfer();
    for (const file of files) transfer.items.add(file);
    input.files = transfer.files;
  }, [files]);

  function commit(next: File[]) {
    if (value === undefined) setOwn(next);
    onValueChange?.(next);
  }

  function add(incoming: File[]) {
    const rejections: FileRejection[] = [];
    const accepted: File[] = [];
    for (const file of incoming) {
      if (!accepts(file, accept)) rejections.push({ file, reason: "type" });
      else if (maxSize !== undefined && file.size > maxSize) {
        rejections.push({ file, reason: "size" });
      } else accepted.push(file);
    }
    if (multiple) {
      const fresh = accepted.filter(
        (file) => !files.some((chosen) => sameFile(chosen, file)),
      );
      if (fresh.length > 0) commit([...files, ...fresh]);
    } else {
      const [first, ...rest] = accepted;
      for (const file of rest) rejections.push({ file, reason: "count" });
      if (first) commit([first]);
    }
    if (rejections.length > 0) onReject?.(rejections);
  }

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    add([...(event.target.files ?? [])]);
  }

  function handleDrop(event: DragEvent<HTMLLabelElement>) {
    // Always, or the browser opens the file in place of the page.
    event.preventDefault();
    setDragging(false);
    if (!disabled) add([...event.dataTransfer.files]);
  }

  return (
    <div
      data-slot="file-upload"
      className={cn("flex flex-col gap-2 text-fg", className)}
    >
      <label
        data-slot="file-upload-dropzone"
        data-dragging={dragging ? "" : undefined}
        data-invalid={invalid ? "" : undefined}
        data-disabled={disabled ? "" : undefined}
        onDragOver={(event) => {
          event.preventDefault();
          if (!disabled) setDragging(true);
        }}
        onDragLeave={(event) => {
          // Leaving for a child of the zone is not leaving the zone.
          if (
            !event.currentTarget.contains(event.relatedTarget as Node | null)
          ) {
            setDragging(false);
          }
        }}
        onDrop={handleDrop}
        className={cn(
          "relative flex cursor-pointer flex-col items-center gap-1 rounded-(--ui-radius-lg) border-(length:--ui-border-width) border-dashed border-border-strong bg-surface p-(--ui-surface-padding) text-center",
          "transition-colors duration-(--ui-duration-fast) ease-(--ui-ease-out) hover:bg-muted",
          "has-focus-visible:outline-(length:--ui-focus-ring-width) has-focus-visible:outline-offset-(--ui-focus-ring-offset) has-focus-visible:outline-ring has-focus-visible:outline-solid",
          "data-dragging:border-accent data-dragging:bg-muted data-invalid:border-danger",
          "data-disabled:cursor-not-allowed data-disabled:opacity-(--ui-disabled-opacity) data-disabled:hover:bg-surface",
        )}
      >
        <UploadIcon className="size-5 text-fg-muted" />
        <span
          data-slot="file-upload-prompt"
          className="text-(length:--ui-text-sm)/(--ui-text-sm--line-height) font-(--ui-font-weight-medium)"
        >
          {children ?? "Drop files here, or click to browse"}
        </span>
        {description ? (
          <span
            data-slot="file-upload-description"
            className="text-(length:--ui-text-xs)/(--ui-text-xs--line-height) text-fg-muted"
          >
            {description}
          </span>
        ) : null}
        {/* Out of sight, not out of the page: it is what takes the focus, opens the
            picker on Enter or Space and is announced. The zone draws its focus ring. */}
        <input
          ref={(node) => {
            inputRef.current = node;
            assignRef(ref, node);
          }}
          type="file"
          data-slot="file-upload-input"
          className="sr-only"
          accept={accept}
          multiple={multiple}
          disabled={disabled}
          aria-invalid={invalid || undefined}
          onChange={handleChange}
          {...props}
        />
      </label>
      {files.length > 0 ? (
        <ul
          data-slot="file-upload-list"
          aria-label={listLabel}
          className="flex flex-col gap-1"
        >
          {files.map((file) => (
            <li
              key={`${file.name}:${file.size}:${file.lastModified}`}
              data-slot="file-upload-item"
              className="flex items-center gap-2 rounded-(--ui-radius-md) border-(length:--ui-border-width) border-border bg-surface px-(--ui-item-padding-x) py-(--ui-item-padding-y) text-(length:--ui-text-sm)/(--ui-text-sm--line-height)"
            >
              <span className="min-w-0 flex-1 truncate">{file.name}</span>
              <span className="shrink-0 text-(length:--ui-text-xs)/(--ui-text-xs--line-height) text-fg-muted tabular-nums">
                {formatSize(file.size)}
              </span>
              <button
                type="button"
                data-slot="file-upload-remove"
                aria-label={removeLabel(file)}
                disabled={disabled}
                onClick={() =>
                  commit(files.filter((chosen) => chosen !== file))
                }
                className={cn(
                  "flex size-6 shrink-0 items-center justify-center rounded-(--ui-radius-sm) text-fg-muted outline-none hover:text-fg",
                  "transition-colors duration-(--ui-duration-fast) ease-(--ui-ease-out)",
                  "focus-visible:outline-(length:--ui-focus-ring-width) focus-visible:outline-offset-1 focus-visible:outline-ring focus-visible:outline-solid",
                  "disabled:pointer-events-none disabled:opacity-(--ui-disabled-opacity)",
                )}
              >
                <XIcon className="size-(--ui-icon-size)" />
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

/** `1536` → `1.5 kB`, in the reader's own number format. */
function formatSize(bytes: number): string {
  const units = ["byte", "kilobyte", "megabyte", "gigabyte"] as const;
  let at = 0;
  let amount = bytes;
  while (amount >= 1000 && at < units.length - 1) {
    amount /= 1000;
    at += 1;
  }
  return new Intl.NumberFormat(undefined, {
    style: "unit",
    unit: units[at],
    unitDisplay: "short",
    maximumFractionDigits: amount < 10 && at > 0 ? 1 : 0,
  }).format(amount);
}
