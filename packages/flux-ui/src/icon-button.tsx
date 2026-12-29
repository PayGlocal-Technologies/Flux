"use client";

import { cn } from "./utils";
import { elevation } from "./elevation";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "./tooltip";
import { Loader2 } from "lucide-react";
import { type ButtonHTMLAttributes, type FocusEvent, type ReactNode, forwardRef } from "react";

export interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  "aria-label": string;
  variant?: "primary" | "secondary" | "ghost" | "outline" | "danger";
  size?: "xs" | "sm" | "md" | "lg" | "xl";
  isLoading?: boolean;
  rounded?: "sm" | "md" | "lg" | "full";
  /**
   * The hover and focus tooltip, a flux `Tooltip`. Defaults to the
   * `aria-label`; pass richer content here, or `false` for none (a button whose
   * meaning is already on screen). A disabled button fires no pointer events,
   * so it shows none either. Shown on hover and on keyboard focus, not on focus
   * moved there by code: a Drawer or Dialog focuses its first button (usually
   * Close) as it opens, which otherwise popped "Close" up on every open.
   */
  tooltip?: ReactNode | false;
}

const variantClasses: Record<NonNullable<IconButtonProps["variant"]>, string> = {
  primary:
    `bg-primary text-primary-foreground border border-primary ${elevation.control} hover:bg-[var(--primary-hover)]`,
  secondary:
    `bg-muted text-foreground border border-border ${elevation.control} hover:bg-muted/85 dark:bg-muted/35 dark:text-foreground dark:border-border dark:hover:bg-muted/55`,
  ghost:
    "bg-transparent text-foreground border border-transparent hover:bg-muted focus-visible:bg-muted/80 active:bg-muted/90",
  outline:
    `bg-card text-foreground border border-border ${elevation.control} hover:bg-muted`,
  danger:
    `bg-red-600 text-white border border-red-600 ${elevation.control} hover:bg-red-700`,
};

const sizeClasses: Record<NonNullable<IconButtonProps["size"]>, string> = {
  xs: "size-7 min-w-7",
  sm: "size-8 min-w-8",
  md: "size-9 min-w-9",
  lg: "size-10 min-w-10",
  xl: "size-11 min-w-11",
};

const iconSizeClasses: Record<NonNullable<IconButtonProps["size"]>, string> = {
  xs: "size-3.5",
  sm: "size-3.5",
  md: "size-4",
  lg: "size-[1.125rem]",
  xl: "size-5",
};

const roundedClasses: Record<NonNullable<IconButtonProps["rounded"]>, string> = {
  sm: "rounded-md",
  md: "rounded-lg",
  lg: "rounded-xl",
  full: "rounded-full",
};

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(
  (
    {
      variant = "primary",
      size = "md",
      isLoading = false,
      rounded = "lg",
      className,
      disabled,
      children,
      "aria-label": ariaLabel,
      tooltip,
      ...props
    },
    ref
  ) => {
    const button = (
      <button
        ref={ref}
        aria-label={ariaLabel}
        disabled={disabled || isLoading}
        className={cn(
          "inline-flex shrink-0 items-center justify-center font-medium",
          "transition-colors duration-pg-fast ease-pg-standard",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/35",
          "disabled:cursor-not-allowed disabled:opacity-50",
          variantClasses[variant],
          sizeClasses[size],
          roundedClasses[rounded],
          className
        )}
        {...props}
      >
        {isLoading ? (
          <Loader2 className={cn("animate-spin", iconSizeClasses[size])} />
        ) : (
          children
        )}
      </button>
    );
    const label = tooltip ?? ariaLabel;
    // Radix opens a tooltip on any focus; a prevented event skips its handler.
    // :focus-visible is the browser's own answer to "should focus show here":
    // true after Tab, false for focus moved by code after a pointer click.
    const skipUnlessFocusVisible = (event: FocusEvent<HTMLButtonElement>) => {
      if (!isFocusVisible(event.currentTarget)) event.preventDefault();
    };
    if (label === false || label === "" || label == null) return button;
    // Own provider, as CopyableCell does, so it works in an app that mounts none.
    return (
      <TooltipProvider delayDuration={200}>
        <Tooltip>
          <TooltipTrigger asChild onFocus={skipUnlessFocusVisible}>
            {button}
          </TooltipTrigger>
          <TooltipContent>{label}</TooltipContent>
        </Tooltip>
      </TooltipProvider>
    );
  }
);
IconButton.displayName = "IconButton";

/** True when the browser would draw a focus ring here; true as well where
 *  `:focus-visible` is unsupported, keeping the old show-on-focus behaviour. */
function isFocusVisible(element: HTMLElement): boolean {
  try {
    return element.matches(":focus-visible");
  } catch {
    return true;
  }
}
