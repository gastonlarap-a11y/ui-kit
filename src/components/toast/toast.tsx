"use client";

import { Toast as BaseToast } from "@base-ui/react/toast";
import type { ToastManager, ToastObject } from "@base-ui/react/toast";
import type { ComponentProps, ReactNode } from "react";

import { cn } from "../../lib/cn.js";

/**
 * Announces something that already happened, without interrupting the user.
 *
 * Mount `<ToastProvider>` once, near the root of your app, and call `useToast()` from
 * anywhere below it. Toasts are announced politely by a live region, so they reach a
 * screen reader without stealing focus.
 *
 * Never put a required action only in a toast: it disappears, and it cannot be reached
 * by keyboard while it is up.
 *
 * The dismiss button stays out of the accessibility tree until the stack is hovered or
 * focused — Base UI's choice, so a screen reader is not read a close control for every
 * toast that passes by.
 *
 * @example
 * // app/layout.tsx
 * <ToastProvider>{children}</ToastProvider>
 *
 * // anywhere below
 * const toast = useToast();
 * toast.add({ title: "Project saved", description: "All changes are live." });
 *
 * Code outside React — a store, a request helper — raises toasts through a manager made
 * once with `createToastManager()` and handed to the provider as `toastManager`.
 *
 * The provider draws its own stack unless `viewport` is `false`. A product with toasts of
 * its own look renders `ToastViewport` itself and builds each toast from `ToastRoot`,
 * `ToastContent`, `ToastTitle`, `ToastDescription`, `ToastAction` and `ToastClose`; every
 * part merges its `className` with the kit's.
 */
export function ToastProvider({
  children,
  viewport = true,
  ...props
}: ComponentProps<typeof BaseToast.Provider> & {
  children?: ReactNode;
  /** `false` leaves the stack to the caller, who renders `ToastViewport` and the toasts. */
  viewport?: boolean;
}) {
  return (
    <BaseToast.Provider {...props}>
      {children}
      {viewport && (
        <ToastViewport>
          <ToastList />
        </ToastViewport>
      )}
    </BaseToast.Provider>
  );
}

type ToastManagerEvent = Parameters<
  Parameters<ToastManager[" subscribe"]>[0]
>[0];

/**
 * Makes a toast manager outside React. Pass it to `ToastProvider` as `toastManager`; its
 * `add`, `close`, `update` and `promise` then work from anywhere, a store included.
 *
 * Unlike Base UI's own, it keeps what is raised while no provider listens — before the
 * provider's first effect has run, which is when start-up errors happen — and hands it to
 * the first one that does. Base UI's manager only relays to the providers subscribed at
 * that moment, so those toasts were lost. A `promise` raised that early resolves to the
 * promise it was given, not to the provider's handled copy.
 */
export function createToastManager<
  Data extends object = object,
>(): ToastManager<Data> {
  const base = BaseToast.createToastManager<Data>();
  const listeners = new Set<(event: ToastManagerEvent) => void>();
  let held: ToastManagerEvent[] = [];

  base[" subscribe"]((event) => {
    if (listeners.size === 0) held.push(event);
    else listeners.forEach((listener) => listener(event));
  });

  return {
    ...base,
    " subscribe"(listener) {
      listeners.add(listener);
      const replay = held;
      held = [];
      replay.forEach((event) => listener(event));
      return () => {
        listeners.delete(listener);
      };
    },
  };
}
export type { ToastManager, ToastObject };

/**
 * Queue handle: `add`, `close`, `update` and `promise`, plus the current `toasts`.
 * Only valid below a `ToastProvider`.
 */
export function useToast() {
  return BaseToast.useToastManager();
}

export interface ToastViewportProps extends ComponentProps<
  typeof BaseToast.Viewport
> {
  /** Props for the portal the viewport renders into; `container` places it elsewhere. */
  portalProps?: Omit<ComponentProps<typeof BaseToast.Portal>, "children">;
}

/**
 * The region the stack lives in, pinned to the bottom end of the window. It is the live
 * region that announces each toast, and F6 moves focus into it.
 */
export function ToastViewport({
  className,
  portalProps,
  ...props
}: ToastViewportProps) {
  return (
    <BaseToast.Portal {...portalProps}>
      <BaseToast.Viewport
        data-slot="toast-viewport"
        className={cn(
          "fixed inset-e-4 bottom-4 z-50 flex w-80 max-w-[calc(100vw-2rem)] flex-col gap-2",
          className,
        )}
        {...props}
      />
    </BaseToast.Portal>
  );
}

/** One toast. Takes the `toast` object from `useToast().toasts`. */
export function ToastRoot({
  className,
  ...props
}: ComponentProps<typeof BaseToast.Root>) {
  return (
    <BaseToast.Root
      data-slot="toast"
      className={cn(
        "relative flex flex-col gap-1 rounded-(--ui-radius-lg) border-(length:--ui-border-width) border-border bg-surface-overlay p-(--ui-popover-padding) text-fg shadow-(--ui-shadow-lg) backdrop-filter-(--ui-overlay-backdrop)",
        "transition-[opacity,transform] duration-(--ui-duration-base) ease-(--ui-ease-out)",
        "data-ending-style:opacity-0 data-starting-style:opacity-0",
        /* Slides in from the edge the viewport is pinned to. `translate-x` is a physical
           transform with no logical form, so the direction is flipped by hand. */
        "data-starting-style:translate-x-full rtl:data-starting-style:-translate-x-full",
        className,
      )}
      {...props}
    />
  );
}

/**
 * Not decorative: Base UI needs it to wire the title and description into the toast's
 * accessible name and description. `ToastClose` goes inside it.
 */
export function ToastContent({
  className,
  ...props
}: ComponentProps<typeof BaseToast.Content>) {
  return (
    <BaseToast.Content
      data-slot="toast-content"
      className={cn("flex flex-col gap-1 pe-6", className)}
      {...props}
    />
  );
}

/** Renders the toast's `title` unless given children of its own. */
export function ToastTitle({
  className,
  ...props
}: ComponentProps<typeof BaseToast.Title>) {
  return (
    <BaseToast.Title
      data-slot="toast-title"
      className={cn(
        "text-(length:--ui-text-sm)/(--ui-text-sm--line-height) font-(--ui-font-weight-semibold)",
        className,
      )}
      {...props}
    />
  );
}

/** Renders the toast's `description` unless given children of its own. */
export function ToastDescription({
  className,
  ...props
}: ComponentProps<typeof BaseToast.Description>) {
  return (
    <BaseToast.Description
      data-slot="toast-description"
      className={cn(
        "text-(length:--ui-text-sm)/(--ui-text-sm--line-height) text-fg-muted",
        className,
      )}
      {...props}
    />
  );
}

/** A button that acts on the toast's subject. Never the only way to do that. */
export function ToastAction({
  className,
  ...props
}: ComponentProps<typeof BaseToast.Action>) {
  return (
    <BaseToast.Action
      data-slot="toast-action"
      className={cn(
        "self-start rounded-(--ui-radius-sm) text-(length:--ui-text-sm)/(--ui-text-sm--line-height) font-(--ui-font-weight-medium) text-accent hover:underline",
        "focus-visible:outline-(length:--ui-focus-ring-width) focus-visible:outline-offset-(--ui-focus-ring-offset) focus-visible:outline-ring focus-visible:outline-solid",
        className,
      )}
      {...props}
    />
  );
}

/**
 * Dismisses the toast. Goes inside `ToastContent`, per Base UI's anatomy — a Close placed
 * as a sibling of Content never renders. Shows "×" and is named "Close" unless told
 * otherwise; `render` swaps the button for a product's own.
 */
export function ToastClose({
  className,
  children = "×",
  ...props
}: ComponentProps<typeof BaseToast.Close>) {
  return (
    <BaseToast.Close
      data-slot="toast-close"
      aria-label="Close"
      className={cn(
        "absolute inset-e-2 top-2 rounded-(--ui-radius-sm) px-1.5 text-(length:--ui-text-lg) leading-none tracking-(--ui-text-lg--letter-spacing) text-fg-muted",
        "hover:text-fg focus-visible:outline-(length:--ui-focus-ring-width) focus-visible:outline-offset-(--ui-focus-ring-offset) focus-visible:outline-ring focus-visible:outline-solid",
        className,
      )}
      {...props}
    >
      {children}
    </BaseToast.Close>
  );
}

/** The provider's own stack: whatever is queued, drawn with the parts above. */
function ToastList() {
  const { toasts } = BaseToast.useToastManager();

  return toasts.map((toast) => (
    <ToastRoot key={toast.id} toast={toast}>
      <ToastContent>
        <ToastTitle />
        <ToastDescription />
        <ToastClose />
      </ToastContent>
    </ToastRoot>
  ));
}
