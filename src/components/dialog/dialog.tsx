"use client";

import { Dialog as BaseDialog } from "@base-ui/react/dialog";
import type { ComponentProps, HTMLAttributes, Ref } from "react";
import { tv, type VariantProps } from "tailwind-variants";

import { cn } from "../../lib/cn.js";
import { XIcon } from "../../lib/icons.js";

export type DialogProps = ComponentProps<typeof BaseDialog.Root>;

/**
 * Modal dialog. Focus trapping, scroll locking, Escape handling and returning focus
 * to the trigger all come from Base UI, so none of it is yours to maintain.
 *
 * Uncontrolled by default; pass `open` and `onOpenChange` to drive it yourself.
 * Always give it a `DialogTitle` — it becomes the dialog's accessible name.
 *
 * `DialogContent` takes a `size` (`sm` to `xl`); `DialogHeader` groups the title and
 * description, and `DialogCloseButton` adds the corner X for a dialog with no footer.
 *
 * @example
 * <Dialog>
 *   <DialogTrigger render={<Button variant="outline">Delete project</Button>} />
 *   <DialogContent>
 *     <DialogTitle>Delete project</DialogTitle>
 *     <DialogDescription>This cannot be undone.</DialogDescription>
 *     <DialogFooter>
 *       <DialogClose render={<Button variant="ghost">Cancel</Button>} />
 *       <DialogClose render={<Button variant="danger">Delete</Button>} />
 *     </DialogFooter>
 *   </DialogContent>
 * </Dialog>
 */
export function Dialog(props: DialogProps) {
  return <BaseDialog.Root {...props} />;
}

export function DialogTrigger(
  props: ComponentProps<typeof BaseDialog.Trigger>,
) {
  return <BaseDialog.Trigger data-slot="dialog-trigger" {...props} />;
}

export function DialogClose(props: ComponentProps<typeof BaseDialog.Close>) {
  return <BaseDialog.Close data-slot="dialog-close" {...props} />;
}

export const dialogContentVariants = tv({
  base: [
    "relative flex w-full flex-col gap-(--ui-surface-gap) rounded-(--ui-radius-lg) border-(length:--ui-border-width) border-border bg-surface-overlay p-(--ui-surface-padding) text-fg shadow-(--ui-shadow-lg) backdrop-filter-(--ui-overlay-backdrop)",
    "transition-[opacity,transform] duration-(--ui-duration-base) ease-(--ui-ease-out)",
    "data-ending-style:scale-95 data-ending-style:opacity-0",
    "data-starting-style:scale-95 data-starting-style:opacity-0",
    /* Leaves room for the corner X only when there is one, so a header without it keeps
       its full width. */
    "[&:has(>[data-slot=dialog-close-button])>[data-slot=dialog-header]]:pe-8",
  ],
  variants: {
    /**
     * Maximum width, from `--ui-dialog-width-*`. `md` is the default and the width the
     * dialog always had; `xl` suits a form with two columns or a preview.
     */
    size: {
      sm: "max-w-(--ui-dialog-width-sm)",
      md: "max-w-(--ui-dialog-width-md)",
      lg: "max-w-(--ui-dialog-width-lg)",
      xl: "max-w-(--ui-dialog-width-xl)",
    },
  },
  defaultVariants: {
    size: "md",
  },
});

/**
 * A part's props: `className` is a string merged with the kit's, so a class here replaces
 * the kit's of the same group, and `data-*` attributes reach the element.
 */
type PartExtras = {
  className?: string;
  [dataAttribute: `data-${string}`]: string | undefined;
};
type BackdropPartProps = Omit<
  ComponentProps<typeof BaseDialog.Backdrop>,
  "className" | "children"
> &
  PartExtras;
type ViewportPartProps = Omit<
  ComponentProps<typeof BaseDialog.Viewport>,
  "className" | "children"
> &
  PartExtras;

export interface DialogContentProps
  extends
    ComponentProps<typeof BaseDialog.Popup>,
    VariantProps<typeof dialogContentVariants> {
  /**
   * The widest the dialog gets, one `--ui-dialog-width-*` property per step. On a
   * narrower screen every step takes the width there is.
   */
  size?: VariantProps<typeof dialogContentVariants>["size"];
  /**
   * Props for the full-screen backdrop behind the dialog: a different scrim, or a data
   * attribute the host reads.
   */
  backdropProps?: BackdropPartProps;
  /**
   * Props for the full-screen viewport that places the dialog — centred by default. Pass
   * `className` to place it elsewhere (`place-items-start pt-24` holds it near the top), or
   * a data attribute that must cover the whole window rather than the panel.
   */
  viewportProps?: ViewportPartProps;
  /**
   * Props for the portal. Its `container` renders the dialog into an element other than
   * `<body>` — one placed where the dialog is declared keeps it in that part of the
   * document, so it stacks among its neighbours as an inline overlay would.
   */
  portalProps?: Omit<ComponentProps<typeof BaseDialog.Portal>, "children">;
}

/**
 * Bundles the portal, backdrop and viewport so consumers only compose what they
 * care about. Enter/exit animations key off Base UI's `data-starting-style` and
 * `data-ending-style` attributes.
 */
export function DialogContent({
  className,
  children,
  size,
  backdropProps: { className: backdropClassName, ...backdropProps } = {},
  viewportProps: { className: viewportClassName, ...viewportProps } = {},
  portalProps,
  ...props
}: DialogContentProps) {
  return (
    <BaseDialog.Portal {...portalProps}>
      <BaseDialog.Backdrop
        data-slot="dialog-backdrop"
        {...backdropProps}
        className={cn(
          "fixed inset-0 bg-scrim backdrop-filter-(--ui-scrim-backdrop)",
          "transition-opacity duration-(--ui-duration-base) ease-(--ui-ease-out)",
          "data-ending-style:opacity-0 data-starting-style:opacity-0",
          backdropClassName,
        )}
      />
      <BaseDialog.Viewport
        data-slot="dialog-viewport"
        {...viewportProps}
        className={cn(
          "fixed inset-0 grid scrollbar-thin scrollbar-thumb-border-strong scrollbar-track-transparent place-items-center overflow-y-auto p-4",
          viewportClassName,
        )}
      >
        <BaseDialog.Popup
          data-slot="dialog-content"
          // Through `cn`, not through the variants' own merge: `cn` is the one that
          // knows a `backdrop-blur-*` passed here replaces the kit's backdrop filter.
          className={cn(
            dialogContentVariants({ size }),
            typeof className === "string" ? className : undefined,
          )}
          {...props}
        >
          {children}
        </BaseDialog.Popup>
      </BaseDialog.Viewport>
    </BaseDialog.Portal>
  );
}

/**
 * Groups `DialogTitle` and `DialogDescription`. When the dialog has a
 * `DialogCloseButton`, the header leaves room for it on the trailing side.
 *
 * @example
 * <DialogHeader>
 *   <DialogTitle>Invite people</DialogTitle>
 *   <DialogDescription>They get an email with a link.</DialogDescription>
 * </DialogHeader>
 */
export function DialogHeader({
  className,
  ...props
}: HTMLAttributes<HTMLDivElement> & { ref?: Ref<HTMLDivElement> }) {
  return (
    <div
      data-slot="dialog-header"
      className={cn("flex flex-col gap-1.5", className)}
      {...props}
    />
  );
}

export interface DialogCloseButtonProps extends Omit<
  ComponentProps<typeof BaseDialog.Close>,
  "children"
> {
  /** Accessible name of the button, which shows only a glyph. Defaults to `"Close"`. */
  label?: string;
}

/**
 * The corner X. It sits on the trailing edge of the dialog — the right in a
 * left-to-right document, the left in a right-to-left one — and is a real
 * `BaseDialog.Close`, so focus returns to the trigger like any other way of closing.
 *
 * @example
 * <DialogContent>
 *   <DialogCloseButton />
 *   <DialogHeader>
 *     <DialogTitle>Keyboard shortcuts</DialogTitle>
 *   </DialogHeader>
 * </DialogContent>
 */
export function DialogCloseButton({
  className,
  label = "Close",
  ...props
}: DialogCloseButtonProps) {
  return (
    <BaseDialog.Close
      data-slot="dialog-close-button"
      aria-label={label}
      className={cn(
        "absolute end-4 top-4 inline-flex size-8 items-center justify-center rounded-(--ui-radius-md) text-fg-muted",
        "transition-colors duration-(--ui-duration-fast) ease-(--ui-ease-out) hover:bg-muted hover:text-fg",
        "outline-none focus-visible:outline-(length:--ui-focus-ring-width) focus-visible:outline-offset-(--ui-focus-ring-offset) focus-visible:outline-ring focus-visible:outline-solid",
        typeof className === "string" ? className : undefined,
      )}
      {...props}
    >
      <XIcon aria-hidden className="size-(--ui-icon-size)" />
    </BaseDialog.Close>
  );
}

export function DialogTitle({
  className,
  ...props
}: ComponentProps<typeof BaseDialog.Title>) {
  return (
    <BaseDialog.Title
      data-slot="dialog-title"
      className={cn(
        "text-(length:--ui-text-lg) leading-none font-(--ui-font-weight-semibold) tracking-(--ui-text-lg--letter-spacing)",
        className,
      )}
      {...props}
    />
  );
}

export function DialogDescription({
  className,
  ...props
}: ComponentProps<typeof BaseDialog.Description>) {
  return (
    <BaseDialog.Description
      data-slot="dialog-description"
      className={cn(
        "text-(length:--ui-text-sm)/(--ui-text-sm--line-height) text-fg-muted",
        className,
      )}
      {...props}
    />
  );
}

export function DialogFooter({
  className,
  ...props
}: HTMLAttributes<HTMLDivElement> & { ref?: Ref<HTMLDivElement> }) {
  return (
    <div
      data-slot="dialog-footer"
      className={cn("flex justify-end gap-2", className)}
      {...props}
    />
  );
}
