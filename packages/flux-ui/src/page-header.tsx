import type { ReactNode } from "react";
import { cn } from "./utils";

interface PageHeaderProps {
  title: ReactNode;
  /** When title is non-plain text (e.g. includes a flag), set for screen readers. */
  titleAriaLabel?: string;
  subtitle?: string;
  actions?: ReactNode;
  className?: string;
}

/**
 * The page's title row: title and subtitle on the left, actions on the right.
 *
 * From lg up it is one row, as it always was. Narrower, one row squeezed the
 * title to a word per line and pushed the actions past the right edge, so:
 * below sm the actions go under the title; from sm to lg the row wraps as a
 * whole, the actions moving under the title as one row when they don't fit
 * beside it. Below lg the actions wrap too, including a group a page wraps in
 * its own flex row (a common way to pass several actions).
 */
export function PageHeader({ title, titleAriaLabel, subtitle, actions, className }: PageHeaderProps) {
  return (
    <div
      className={cn(
        "flex items-start justify-between mb-6",
        "max-sm:flex-col max-sm:gap-3 sm:max-lg:flex-wrap sm:max-lg:gap-x-4 sm:max-lg:gap-y-3",
        className
      )}
    >
      <div className="max-lg:min-w-0">
        <h1
          className="text-xl font-semibold text-foreground tracking-tight flex items-center gap-2.5 flex-wrap"
          {...(titleAriaLabel ? { "aria-label": titleAriaLabel } : {})}
        >
          {title}
        </h1>
        {subtitle && <p className="text-sm text-muted-foreground mt-0.5">{subtitle}</p>}
      </div>
      {actions && (
        <div className="flex items-center gap-2 max-lg:flex-wrap max-lg:[&>div]:flex-wrap">{actions}</div>
      )}
    </div>
  );
}
