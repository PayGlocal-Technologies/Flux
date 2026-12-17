"use client";

import type { ReactNode } from "react";
import { ChevronDown, MoreVertical } from "lucide-react";
import { ToolbarButton } from "./filter-chips";
import { Button, type ButtonProps } from "./button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "./dropdown-menu";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "./tooltip";
import { cn } from "./utils";

/** One entry of an action that opens a menu (a "Risk Report ▾"). */
export interface ToolbarMenuItem {
  key: string;
  label: ReactNode;
  onSelect: () => void;
  disabled?: boolean;
}

/** One table-toolbar action, described rather than rendered. */
export interface ToolbarAction {
  key: string;
  label: string;
  /** The leading icon, as on `ToolbarButton`. */
  icon?: ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  isLoading?: boolean;
  /**
   * Why the action is unavailable, or what it does: a tooltip on the button.
   * In the kebab, where there is no hover, it shows as a second line under the
   * item only while the item is unavailable, so the reason is not lost and an
   * ordinary menu stays one line per item.
   */
  hint?: string;
  /** Makes the action a menu: a dropdown button on wide screens, a submenu in the kebab. */
  items?: ToolbarMenuItem[];
}

export interface ToolbarActionsProps {
  /** In toolbar order: Refresh first by convention. */
  actions: ToolbarAction[];
  /**
   * The column picker. It stays a button at every width, because its popover
   * cannot be opened from a menu item. On wide screens it sits right after the
   * first action (Refresh, by convention), and below `lg` before the kebab.
   */
  columns?: ReactNode;
  /** Accessible name of the kebab. Default "More actions". */
  menuLabel?: string;
  className?: string;
}

function ActionButton({ action }: { action: ToolbarAction }) {
  const button = action.items ? (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <ToolbarButton
          leftIcon={action.icon}
          rightIcon={<ChevronDown className="h-3.5 w-3.5" />}
          disabled={action.disabled}
          isLoading={action.isLoading}
        >
          {action.label}
        </ToolbarButton>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {action.items.map((item) => (
          <DropdownMenuItem key={item.key} disabled={item.disabled} onSelect={item.onSelect}>
            {item.label}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  ) : (
    <ToolbarButton
      leftIcon={action.icon}
      onClick={action.onClick}
      disabled={action.disabled}
      isLoading={action.isLoading}
    >
      {action.label}
    </ToolbarButton>
  );
  if (!action.hint) return button;
  return (
    <TooltipProvider delayDuration={200}>
      <Tooltip>
        {/* A disabled button gets no pointer events, so the tooltip hangs off
            a wrapper that always does. */}
        <TooltipTrigger asChild>
          <span className="inline-flex">{button}</span>
        </TooltipTrigger>
        <TooltipContent>{action.hint}</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}

function MenuLabel({ action, unavailable }: { action: ToolbarAction; unavailable?: boolean }) {
  return (
    <>
      {action.icon ? (
        <span className="flex shrink-0 [&_svg]:h-3.5 [&_svg]:w-3.5" aria-hidden>
          {action.icon}
        </span>
      ) : null}
      <span className="flex min-w-0 flex-col">
        <span>{action.label}</span>
        {unavailable && action.hint ? (
          <span className="text-[11px] leading-snug text-muted-foreground">{action.hint}</span>
        ) : null}
      </span>
    </>
  );
}

function ActionMenuEntry({ action }: { action: ToolbarAction }) {
  const unavailable = action.disabled || action.isLoading;
  if (action.items) {
    return (
      <DropdownMenuSub>
        <DropdownMenuSubTrigger disabled={unavailable}>
          <MenuLabel action={action} unavailable={unavailable} />
        </DropdownMenuSubTrigger>
        <DropdownMenuSubContent>
          {action.items.map((item) => (
            <DropdownMenuItem key={item.key} disabled={item.disabled} onSelect={item.onSelect}>
              {item.label}
            </DropdownMenuItem>
          ))}
        </DropdownMenuSubContent>
      </DropdownMenuSub>
    );
  }
  return (
    <DropdownMenuItem disabled={unavailable} onSelect={() => action.onClick?.()}>
      <MenuLabel action={action} unavailable={unavailable} />
    </DropdownMenuItem>
  );
}

/**
 * A table toolbar's actions, as buttons from `lg` up and as one kebab menu
 * below it, so the row stays a single line on a tablet or a phone instead of
 * wrapping into two or three. Goes in `FilterToolbar`'s `actions` slot, beside
 * anything that should stay visible at every width (a live-status badge).
 *
 * A toolbar with a single action keeps its button: a menu of one is a click
 * for nothing. Both layouts render and CSS shows one, as `DataCardList` does,
 * so the first paint is right without a media-query hook.
 */
export function ToolbarActions({
  actions,
  columns,
  menuLabel = "More actions",
  className,
}: ToolbarActionsProps) {
  const [first, ...rest] = actions;
  if (actions.length < 2) {
    return (
      <div className={cn("flex flex-wrap items-center gap-2", className)}>
        {first ? <ActionButton action={first} /> : null}
        {columns}
      </div>
    );
  }
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <div className="flex flex-wrap items-center gap-2 max-lg:hidden">
        <ActionButton action={first} />
        {columns}
        {rest.map((action) => (
          <ActionButton key={action.key} action={action} />
        ))}
      </div>
      <div className="flex items-center gap-2 lg:hidden">
        {columns}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <ToolbarButton aria-label={menuLabel} className="px-2">
              <MoreVertical className="h-3.5 w-3.5" />
            </ToolbarButton>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="min-w-[180px]">
            {actions.map((action) => (
              <ActionMenuEntry key={action.key} action={action} />
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
}

/** One page-header action: a {@link ToolbarAction} with a button style. */
export interface HeaderAction extends ToolbarAction {
  /** Default "outline"; the page's main action is usually "primary". */
  variant?: ButtonProps["variant"];
  /** Stays a button below sm instead of moving into the kebab. Use for the page's main action. */
  primary?: boolean;
}

export interface PageHeaderActionsProps {
  actions: HeaderAction[];
  /** Accessible name of the kebab. Default "More actions". */
  menuLabel?: string;
  className?: string;
}

function HeaderButton({ action }: { action: HeaderAction }) {
  return (
    <Button
      type="button"
      variant={action.variant ?? "outline"}
      leftIcon={action.icon}
      onClick={action.onClick}
      disabled={action.disabled}
      isLoading={action.isLoading}
    >
      {action.label}
    </Button>
  );
}

/**
 * A page header's actions: buttons from sm up, and below it the `primary`
 * ones as buttons plus one kebab holding the rest. Three or four header
 * buttons otherwise stack down a phone's first screen before any content.
 * Goes in `PageHeader`'s `actions`. Same data shape and menu as
 * {@link ToolbarActions}, but in the page's own button styles; an action with
 * `items` is a menu on wide screens too. A header with one secondary action
 * keeps its button.
 */
export function PageHeaderActions({
  actions,
  menuLabel = "More actions",
  className,
}: PageHeaderActionsProps) {
  const secondary = actions.filter((a) => !a.primary);
  const collapse = secondary.length >= 2;
  const wide = (action: HeaderAction) =>
    action.items ? (
      <DropdownMenu key={action.key}>
        <DropdownMenuTrigger asChild>
          <Button
            type="button"
            variant={action.variant ?? "outline"}
            leftIcon={action.icon}
            rightIcon={<ChevronDown className="h-3.5 w-3.5" />}
            disabled={action.disabled}
            isLoading={action.isLoading}
          >
            {action.label}
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          {action.items.map((item) => (
            <DropdownMenuItem key={item.key} disabled={item.disabled} onSelect={item.onSelect}>
              {item.label}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    ) : (
      <HeaderButton key={action.key} action={action} />
    );
  return (
    <div className={cn("flex flex-wrap items-center gap-2.5", className)}>
      {actions.map((action) => (
        // Below sm only the primary ones stay out when the rest collapse.
        <div key={action.key} className={cn("contents", collapse && !action.primary && "max-sm:hidden")}>
          {wide(action)}
        </div>
      ))}
      {collapse ? (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button type="button" variant="outline" aria-label={menuLabel} className="px-2.5 sm:hidden">
              <MoreVertical className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="min-w-[200px]">
            {secondary.map((action) => (
              <ActionMenuEntry key={action.key} action={action} />
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      ) : null}
    </div>
  );
}
