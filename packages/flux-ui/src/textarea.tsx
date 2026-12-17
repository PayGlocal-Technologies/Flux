import * as React from "react";

import { cn } from "./utils";
import { elevation } from "./elevation";

export interface TextareaProps extends React.ComponentProps<"textarea"> {
  /**
   * Grow and shrink with the content instead of staying a fixed height, using
   * CSS `field-sizing: content` (wrapped lines count). Off by default, so
   * existing textareas are unchanged.
   *
   * Browsers without `field-sizing` keep a fixed `minRows` height and scroll.
   */
  autoResize?: boolean;
  /** With `autoResize`: never shorter than this many rows. Default 3. */
  minRows?: number;
  /** With `autoResize`: never taller than this many rows; scrolls past it. Default unlimited. */
  maxRows?: number;
}

/**
 * The block chrome around the text in the default styles: `py-3` (1.5rem) plus
 * a 1px border top and bottom. Row limits are lines of text (`lh`) plus this,
 * because the box is border-box. A caller that changes the vertical padding
 * shifts the limits by the difference.
 */
const BLOCK_CHROME = "1.5rem + 2px";

const rowsHeight = (rows: number) => `calc(${rows} * 1lh + ${BLOCK_CHROME})`;

/** Sizing styles for `autoResize`; plain textareas get none. Exported for tests only. */
export function autoResizeStyle(
  autoResize: boolean,
  minRows: number,
  maxRows: number | undefined,
): React.CSSProperties | undefined {
  if (!autoResize) return undefined;
  return {
    // Not in every React CSSProperties version yet, hence the cast.
    ...({ fieldSizing: "content" } as React.CSSProperties),
    minHeight: rowsHeight(minRows),
    ...(maxRows === undefined ? {} : { maxHeight: rowsHeight(maxRows) }),
  };
}

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  (
    { className, style, autoResize = false, minRows = 3, maxRows, ...props },
    ref,
  ) => {
    return (
      <textarea
        className={cn(
          "flex w-full rounded-lg border border-border bg-card px-4 py-3 text-[15px] leading-relaxed transition-colors",
          // The fixed floor would fight minRows; a dragged height would fight the content.
          autoResize ? "resize-none" : "min-h-[5.5rem]",
          elevation.field,
          "placeholder:text-muted-foreground",
          "focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring",
          "disabled:cursor-not-allowed disabled:opacity-50",
          "aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40",
          className,
        )}
        style={
          autoResize
            ? { ...autoResizeStyle(true, minRows, maxRows), ...style }
            : style
        }
        ref={ref}
        {...props}
      />
    );
  },
);
Textarea.displayName = "Textarea";

export { Textarea };
