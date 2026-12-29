"use client";

import { useEffect, useId, useRef, type CSSProperties, type ReactNode } from "react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./select";
import { Tabs, TabsList, TabsTrigger } from "./tabs";
import { SCROLL_FADE_CSS, SCROLL_FADE_SIZE, SCROLL_FADE_X_CLASSES } from "./scroll-fade";
import { cn } from "./utils";

/**
 * Two presets over the `Tabs` primitives, for the two jobs a tab row actually
 * does. They are separate components on purpose, so a page can show both
 * without the reader having to work out which row governs what:
 *
 * - {@link UnderlineTabs} is the **page-level** bar that segments a view into
 *   sections — full-width, one sliding indicator, the thing a URL usually
 *   follows.
 * - {@link SegmentedTabs} is the **compact scoping strip** for a required
 *   single choice that qualifies the content beside it: which status a list is
 *   filtered by, which period a summary describes.
 *
 * Neither is a filter chip. A chip is for an *optional* filter that can be
 * cleared; both of these always have exactly one option selected, so neither
 * ever renders a clear affordance.
 */

export interface UnderlineTab {
  value: string;
  /**
   * A plain string for an ordinary tab; a node when the tab carries an
   * annotation beside its name, such as a status badge showing the state of
   * the section behind it.
   */
  label: ReactNode;
}

/**
 * Page-level tab bar with a single shared indicator that slides between tabs,
 * rather than each tab drawing its own underline.
 *
 * The indicator is placed by CSS anchor positioning: the active tab is the
 * anchor, and the indicator takes its left edge, width and bottom from it, so
 * a label that grows (a count arriving beside a tab's name) or a sibling that
 * shifts it along moves the indicator with no script measuring anything. It
 * sits flush on the tab's bottom edge instead of floating below the label.
 * Where anchor positioning is missing (Safari before 26) the shared indicator
 * is hidden and the active tab draws the same 2px underline itself, so only
 * the slide is lost.
 *
 * `actions` renders flush right on the same row, tabs staying left-aligned,
 * which is where a page puts its primary CTA.
 *
 * Tabs wider than their container (a phone, a narrow card) scroll sideways
 * inside the strip, with an edge fade on the side that has more, instead of
 * being cut off with no way to reach them. The active tab is scrolled into
 * view, so a page opened on the last tab shows it.
 */
export function UnderlineTabs({
  tabs,
  value,
  onValueChange,
  actions,
  className,
}: {
  tabs: readonly UnderlineTab[];
  value: string;
  onValueChange: (value: string) => void;
  actions?: ReactNode;
  className?: string;
}) {
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const listRef = useRef<HTMLDivElement>(null);
  // One anchor name per strip, so two UnderlineTabs on a page never share one.
  // useId's punctuation is not valid in a dashed ident.
  const anchorName = `--flux-tab-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;

  // Bring the active tab into view when the strip scrolls. Only the strip
  // moves, never the page (scrollIntoView would scroll the page too). This is
  // the one thing left in script: CSS cannot scroll a container.
  useEffect(() => {
    const el = tabRefs.current[value];
    const list = listRef.current;
    if (!el || !list || list.scrollWidth <= list.clientWidth) return;
    const start = el.offsetLeft;
    const end = start + el.offsetWidth;
    // Under an edge fade counts as out of view: a tab half faded out at the
    // end of the strip does not read as the selected one.
    if (
      start < list.scrollLeft + SCROLL_FADE_SIZE ||
      end > list.scrollLeft + list.clientWidth - SCROLL_FADE_SIZE
    ) {
      list.scrollLeft = Math.max(0, start - 24);
    }
  }, [value]);

  return (
    <Tabs value={value} onValueChange={onValueChange} className={className}>
      <style>{SCROLL_FADE_CSS + UNDERLINE_INDICATOR_CSS}</style>
      <div className="flex flex-wrap items-center justify-between gap-3">
        {/* `relative` here rather than on the row, so the indicator measures
            against the tab strip itself and is unaffected by `actions`. */}
        <TabsList
          ref={listRef}
          className={cn(
            "relative h-auto max-w-full min-w-0 justify-start gap-5 rounded-none border-0 bg-transparent p-0",
            SCROLL_FADE_X_CLASSES
          )}
        >
          {tabs.map((tab) => (
            <TabsTrigger
              key={tab.value}
              ref={(el) => {
                tabRefs.current[tab.value] = el;
              }}
              value={tab.value}
              style={
                tab.value === value ? ({ anchorName } as CSSProperties) : undefined
              }
              className="flux-underline-tab h-auto shrink-0 rounded-none px-0 py-2.5 text-[13px] font-medium text-muted-foreground shadow-none data-[state=active]:bg-transparent data-[state=active]:text-primary data-[state=active]:shadow-none"
            >
              {tab.label}
            </TabsTrigger>
          ))}
          <span
            aria-hidden
            className="flux-underline-indicator absolute h-0.5 bg-primary transition-all duration-200 ease-out"
            style={{ positionAnchor: anchorName } as CSSProperties}
          />
        </TabsList>

        {actions ? <div className="flex shrink-0 items-center gap-2">{actions}</div> : null}
      </div>
    </Tabs>
  );
}

/**
 * The indicator's placement, and the per-tab underline that replaces it where
 * anchor positioning is missing. In a `<style>` because the values are CSS
 * functions an inline style cannot guard with `@supports`.
 */
const UNDERLINE_INDICATOR_CSS = `
@supports (anchor-name: --a) {
  .flux-underline-indicator { left: anchor(left); bottom: anchor(bottom); width: anchor-size(width); }
}
@supports not (anchor-name: --a) {
  .flux-underline-indicator { display: none; }
  .flux-underline-tab[data-state="active"] { box-shadow: inset 0 -2px 0 var(--primary); }
}
`;

export interface SegmentedTabOption<T extends string = string> {
  value: T;
  label: string;
}

/**
 * The compact strip that scopes the content beside it.
 *
 * Plain underlined triggers, not the `Tabs` pill look: no container
 * background, border or padding — a gap row of triggers, each just an
 * underline and a colour change when active. Still Radix `Tabs` underneath, so
 * keyboard navigation and `aria-selected` come free; only the classes differ.
 *
 * With `collapseToSelect`, the strip becomes a `Select` below `md`. Both
 * controls drive the same state, so resizing mid-session can never leave the
 * two disagreeing about which option is chosen. The `Select` is at least
 * 9.5rem and grows to fit a long option ("Action required"), up to the width
 * it has. Without it, a strip wider than its container scrolls, as
 * UnderlineTabs does.
 */
export function SegmentedTabs<T extends string>({
  options,
  value,
  onValueChange,
  label = "Options",
  collapseToSelect = true,
  className,
}: {
  options: readonly SegmentedTabOption<T>[];
  value: T;
  onValueChange: (value: T) => void;
  /** Accessible name for both controls. */
  label?: string;
  /**
   * Swap to a `Select` below `md`. Leave on for a strip that would otherwise
   * crowd a narrow screen; turn it off where the row already has the room and
   * a dropdown would read as a different control appearing.
   */
  collapseToSelect?: boolean;
  className?: string;
}) {
  return (
    <>
      <style>{SCROLL_FADE_CSS}</style>
      <Tabs
        value={value}
        onValueChange={(next) => onValueChange(next as T)}
        className={cn(collapseToSelect && "hidden md:block", className)}
      >
        <TabsList
          aria-label={label}
          className={cn(
            "h-auto max-w-full min-w-0 justify-start gap-4 rounded-none border-0 bg-transparent p-0",
            SCROLL_FADE_X_CLASSES
          )}
        >
          {options.map((option) => (
            <TabsTrigger
              key={option.value}
              value={option.value}
              className="h-auto shrink-0 rounded-none border-b-2 border-transparent px-0 py-1 text-[13px] font-medium text-muted-foreground shadow-none data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:text-primary data-[state=active]:shadow-none"
            >
              {option.label}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>

      {collapseToSelect ? (
        <Select value={value} onValueChange={(next) => onValueChange(next as T)}>
          <SelectTrigger className="h-8 w-auto max-w-full min-w-[9.5rem] md:hidden" aria-label={label}>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {options.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      ) : null}
    </>
  );
}
