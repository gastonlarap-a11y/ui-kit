import type { HTMLAttributes, LiHTMLAttributes, Ref } from "react";

import { cn } from "../../lib/cn.js";
import { CheckIcon } from "../../lib/icons.js";

type ParagraphProps = HTMLAttributes<HTMLParagraphElement> & {
  ref?: Ref<HTMLParagraphElement>;
};

export interface StepperProps extends HTMLAttributes<HTMLOListElement> {
  /**
   * `horizontal` lays the steps in a row, each as wide as the next; `vertical` stacks
   * them, which is what fits a phone or a sidebar. Defaults to `horizontal`.
   */
  orientation?: "horizontal" | "vertical";
  ref?: Ref<HTMLOListElement>;
}

/**
 * Where someone is in a process with a known number of steps: a checkout, an
 * onboarding, an import. An ordered list, so a screen reader announces "step 2 of 4"
 * from the markup, and the step in progress carries `aria-current="step"`.
 *
 * It shows progress and does not navigate: which step is `current` is yours to say.
 * Put a link in the title of a step the reader may go back to.
 *
 * Name it with `aria-label`, so the list says which process it belongs to.
 *
 * @example
 * <Stepper aria-label="Checkout">
 *   <StepperItem status="complete">
 *     <StepperTitle>Cart</StepperTitle>
 *   </StepperItem>
 *   <StepperItem status="current">
 *     <StepperTitle>Shipping</StepperTitle>
 *     <StepperDescription>Where it goes, and how fast.</StepperDescription>
 *   </StepperItem>
 *   <StepperItem>
 *     <StepperTitle>Payment</StepperTitle>
 *   </StepperItem>
 * </Stepper>
 */
export function Stepper({
  orientation = "horizontal",
  className,
  ...props
}: StepperProps) {
  return (
    <ol
      data-slot="stepper"
      data-orientation={orientation}
      className={cn(
        "group/stepper flex text-fg [counter-reset:step]",
        orientation === "horizontal" ? "flex-row" : "flex-col",
        className,
      )}
      {...props}
    />
  );
}

export interface StepperItemProps extends LiHTMLAttributes<HTMLLIElement> {
  /**
   * Where the step stands: `complete` draws a check, `current` is the one in progress
   * and is announced as such, `upcoming` is still ahead. Defaults to `upcoming`.
   */
  status?: "complete" | "current" | "upcoming";
  /**
   * What a screen reader hears before the title of a completed step, since the check
   * and the colour are for the eye. Defaults to `"Completed"`.
   */
  completedLabel?: string;
  ref?: Ref<HTMLLIElement>;
}

/**
 * One step. Its number, or the check once it is complete, and the line to the next step
 * are drawn for you and hidden from assistive technology: the list already counts.
 *
 * @example
 * <StepperItem status="current">
 *   <StepperTitle>Shipping</StepperTitle>
 * </StepperItem>
 */
export function StepperItem({
  status = "upcoming",
  completedLabel = "Completed",
  className,
  children,
  ...props
}: StepperItemProps) {
  return (
    <li
      data-slot="stepper-item"
      data-status={status}
      aria-current={status === "current" ? "step" : undefined}
      className={cn(
        "group/stepper-item flex min-w-0 [counter-increment:step]",
        "group-data-[orientation=horizontal]/stepper:flex-1 group-data-[orientation=horizontal]/stepper:flex-col",
        "group-data-[orientation=vertical]/stepper:gap-3",
        className,
      )}
      {...props}
    >
      {/* A track of its own rather than a line positioned over the list: it needs no
          offset, so it runs the right way under `dir="rtl"` without being told. */}
      <span
        aria-hidden
        className="flex items-center group-data-[orientation=vertical]/stepper:flex-col"
      >
        <span
          data-slot="stepper-marker"
          className={cn(
            "flex size-7 shrink-0 items-center justify-center rounded-full text-(length:--ui-text-xs)/(--ui-text-xs--line-height) font-(--ui-font-weight-medium) tabular-nums",
            status === "complete" && "bg-accent text-accent-fg",
            // The number is the list's own counter, so steps are never numbered by hand.
            status !== "complete" && "before:content-[counter(step)]",
            status === "current" &&
              "border-(length:--ui-border-width-thick) border-accent text-fg",
            status === "upcoming" &&
              "border-(length:--ui-border-width) border-border-strong text-fg-muted",
          )}
        >
          {status === "complete" ? <CheckIcon className="size-4" /> : null}
        </span>
        <span
          data-slot="stepper-connector"
          className={cn(
            "flex-1 bg-border group-last/stepper-item:hidden group-data-[status=complete]/stepper-item:bg-accent",
            "group-data-[orientation=horizontal]/stepper:mx-2 group-data-[orientation=horizontal]/stepper:h-(--ui-border-width-thick)",
            "group-data-[orientation=vertical]/stepper:my-1 group-data-[orientation=vertical]/stepper:min-h-4 group-data-[orientation=vertical]/stepper:w-(--ui-border-width-thick)",
          )}
        />
      </span>
      <div
        data-slot="stepper-content"
        className={cn(
          "flex min-w-0 flex-col gap-0.5",
          "group-data-[orientation=horizontal]/stepper:pe-3 group-data-[orientation=horizontal]/stepper:pt-2",
          "group-data-[orientation=vertical]/stepper:flex-1 group-data-[orientation=vertical]/stepper:pt-1 group-data-[orientation=vertical]/stepper:pb-6 group-data-[orientation=vertical]/stepper:group-last/stepper-item:pb-0",
        )}
      >
        {status === "complete" ? (
          <span className="sr-only">{completedLabel}: </span>
        ) : null}
        {children}
      </div>
    </li>
  );
}

/** What the step is called, in a word or two. */
export function StepperTitle({ className, ...props }: ParagraphProps) {
  return (
    <p
      data-slot="stepper-title"
      className={cn(
        "text-(length:--ui-text-sm)/(--ui-text-sm--line-height) font-(--ui-font-weight-medium) text-fg group-data-[status=upcoming]/stepper-item:text-fg-muted",
        className,
      )}
      {...props}
    />
  );
}

/** What happens in the step, when its title is not enough. */
export function StepperDescription({ className, ...props }: ParagraphProps) {
  return (
    <p
      data-slot="stepper-description"
      className={cn(
        "text-(length:--ui-text-xs)/(--ui-text-xs--line-height) wrap-break-word text-fg-muted",
        className,
      )}
      {...props}
    />
  );
}
