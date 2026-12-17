"use client";
"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/index.ts
var index_exports = {};
__export(index_exports, {
  Accordion: () => Accordion,
  AccordionContent: () => AccordionContent,
  AccordionItem: () => AccordionItem,
  AccordionTrigger: () => AccordionTrigger,
  AddFilterMenu: () => AddFilterMenu,
  Alert: () => Alert,
  AlertDescription: () => AlertDescription,
  AlertTitle: () => AlertTitle,
  AttentionListTemplate: () => AttentionListTemplate,
  Avatar: () => Avatar,
  AvatarFallback: () => AvatarFallback,
  AvatarGroup: () => AvatarGroup,
  AvatarImage: () => AvatarImage,
  AvatarTag: () => AvatarTag,
  Badge: () => Badge,
  Banner: () => Banner,
  Blanket: () => Blanket,
  Box: () => Box,
  Breadcrumb: () => Breadcrumb,
  BreadcrumbEllipsis: () => BreadcrumbEllipsis,
  BreadcrumbItem: () => BreadcrumbItem,
  BreadcrumbLink: () => BreadcrumbLink,
  BreadcrumbList: () => BreadcrumbList,
  BreadcrumbPage: () => BreadcrumbPage,
  BreadcrumbSeparator: () => BreadcrumbSeparator,
  Button: () => Button,
  ButtonGroup: () => ButtonGroup,
  COPY_BUTTON_COPIED_CLASSES: () => COPY_BUTTON_COPIED_CLASSES,
  COUNTRIES: () => COUNTRIES,
  Calendar: () => Calendar,
  CalendarDateFilterChip: () => CalendarDateFilterChip,
  CalendarDayButton: () => CalendarDayButton,
  Callout: () => Callout,
  CalloutIcon: () => CalloutIcon,
  CalloutText: () => CalloutText,
  CalloutTitle: () => CalloutTitle,
  Card: () => Card,
  CardAction: () => CardAction,
  CardContent: () => CardContent,
  CardDescription: () => CardDescription,
  CardFooter: () => CardFooter,
  CardHeader: () => CardHeader,
  CardTitle: () => CardTitle,
  CategoryBarChartTemplate: () => CategoryBarChartTemplate,
  ChartContainer: () => ChartContainer,
  ChartLegend: () => ChartLegend,
  ChartLegendContent: () => ChartLegendContent,
  ChartSkeleton: () => ChartSkeleton,
  ChartStyle: () => ChartStyle,
  ChartTooltip: () => ChartTooltip,
  ChartTooltipContent: () => ChartTooltipContent,
  Checkbox: () => Checkbox,
  CheckboxSelect: () => CheckboxSelect,
  CheckboxTree: () => CheckboxTree,
  Code: () => Code,
  CodeBlock: () => CodeBlock,
  ColumnManager: () => ColumnManager,
  Command: () => Command,
  CommandEmpty: () => CommandEmpty,
  CommandGroup: () => CommandGroup,
  CommandInput: () => CommandInput,
  CommandItem: () => CommandItem,
  CommandList: () => CommandList,
  CommandSeparator: () => CommandSeparator,
  CommandShortcut: () => CommandShortcut,
  CopyButton: () => CopyButton,
  CopyableCell: () => CopyableCell,
  CountrySelect: () => CountrySelect,
  CurrencyAmountInput: () => CurrencyAmountInput,
  DAYS_SHORT: () => DAYS_SHORT,
  DEFAULT_RANGE_FROM_TIME: () => DEFAULT_RANGE_FROM_TIME,
  DEFAULT_RANGE_TO_TIME: () => DEFAULT_RANGE_TO_TIME,
  DashboardAreaChartTemplate: () => DashboardAreaChartTemplate,
  DataCardList: () => DataCardList,
  DataTable: () => DataTable,
  DataTableCard: () => DataTableCard,
  DatePicker: () => DatePicker,
  DateRangeFilterChip: () => DateRangeFilterChip,
  Dialog: () => Dialog,
  DialogClose: () => DialogClose,
  DialogContent: () => DialogContent,
  DialogDescription: () => DialogDescription,
  DialogPortal: () => DialogPortal,
  DialogTitle: () => DialogTitle,
  DialogTrigger: () => DialogTrigger,
  Drawer: () => Drawer,
  DrawerClose: () => DrawerClose,
  DrawerContent: () => DrawerContent,
  DrawerDescription: () => DrawerDescription,
  DrawerFooter: () => DrawerFooter,
  DrawerHeader: () => DrawerHeader,
  DrawerTitle: () => DrawerTitle,
  DrawerTrigger: () => DrawerTrigger,
  DropdownMenu: () => DropdownMenu,
  DropdownMenuCheckboxItem: () => DropdownMenuCheckboxItem,
  DropdownMenuContent: () => DropdownMenuContent,
  DropdownMenuGroup: () => DropdownMenuGroup,
  DropdownMenuItem: () => DropdownMenuItem,
  DropdownMenuLabel: () => DropdownMenuLabel,
  DropdownMenuPortal: () => DropdownMenuPortal,
  DropdownMenuRadioGroup: () => DropdownMenuRadioGroup,
  DropdownMenuRadioItem: () => DropdownMenuRadioItem,
  DropdownMenuSeparator: () => DropdownMenuSeparator,
  DropdownMenuShortcut: () => DropdownMenuShortcut,
  DropdownMenuSub: () => DropdownMenuSub,
  DropdownMenuSubContent: () => DropdownMenuSubContent,
  DropdownMenuSubTrigger: () => DropdownMenuSubTrigger,
  DropdownMenuTrigger: () => DropdownMenuTrigger,
  EMPTY_DATE: () => EMPTY_DATE,
  EMPTY_RELATIVE_RANGE: () => EMPTY_RELATIVE_RANGE,
  EmptyState: () => EmptyState,
  Field: () => Field,
  FieldContent: () => FieldContent,
  FieldDescription: () => FieldDescription,
  FieldError: () => FieldError,
  FieldGroup: () => FieldGroup,
  FieldLabel: () => FieldLabel,
  FieldLegend: () => FieldLegend,
  FieldSeparator: () => FieldSeparator,
  FieldSet: () => FieldSet,
  FieldTitle: () => FieldTitle,
  FilterChip: () => FilterChip,
  FilterChipActions: () => FilterChipActions,
  FilterChipClearButton: () => FilterChipClearButton,
  FilterChipGroup: () => FilterChipGroup,
  FilterChipLabelTrigger: () => FilterChipLabelTrigger,
  FilterChipShell: () => FilterChipShell,
  FilterToolbar: () => FilterToolbar,
  Flag: () => Flag,
  FlagGroup: () => FlagGroup,
  Flex: () => Flex,
  Form: () => Form,
  FormControl: () => FormControl,
  FormDescription: () => FormDescription,
  FormError: () => FormError,
  FormField: () => FormField,
  FormItem: () => FormItem,
  FormLabel: () => FormLabel,
  Grid: () => Grid,
  GroupedBarChartTemplate: () => GroupedBarChartTemplate,
  Heading: () => Heading,
  Hide: () => Hide,
  IconButton: () => IconButton,
  Inline: () => Inline,
  InlineDialog: () => InlineDialog,
  InlineDialogContent: () => InlineDialogContent,
  InlineDialogTrigger: () => InlineDialogTrigger,
  InlineEdit: () => InlineEdit,
  Input: () => Input,
  InputGroup: () => InputGroup,
  InputGroupAddon: () => InputGroupAddon,
  InputGroupButton: () => InputGroupButton,
  InputGroupInput: () => InputGroupInput,
  InputGroupText: () => InputGroupText,
  InputGroupTextarea: () => InputGroupTextarea,
  Label: () => Label,
  Link: () => Link,
  Lozenge: () => Lozenge,
  MONTHS_SHORT: () => MONTHS_SHORT,
  Menu: () => Menu,
  MenuDivider: () => MenuDivider,
  MenuItem: () => MenuItem,
  MenuSection: () => MenuSection,
  MetricSparklineCard: () => MetricSparklineCard,
  MetricText: () => MetricText,
  MiniSparklineChartCard: () => MiniSparklineChartCard,
  MonthRangeFilterChip: () => MonthRangeFilterChip,
  NumberRangeFilterChip: () => NumberRangeFilterChip,
  OtpInput: () => OtpInput,
  PageHeader: () => PageHeader,
  Pagination: () => Pagination,
  PaginationContent: () => PaginationContent,
  PaginationEllipsis: () => PaginationEllipsis,
  PaginationItem: () => PaginationItem,
  PaginationLink: () => PaginationLink,
  PaginationNext: () => PaginationNext,
  PaginationPrevious: () => PaginationPrevious,
  PasswordInput: () => PasswordInput,
  Popover: () => Popover,
  PopoverAnchor: () => PopoverAnchor,
  PopoverContent: () => PopoverContent,
  PopoverTrigger: () => PopoverTrigger,
  Progress: () => Progress,
  ProgressIndicator: () => ProgressIndicator,
  ProgressTracker: () => ProgressTracker,
  RadioGroup: () => RadioGroup,
  RadioGroupItem: () => RadioGroupItem,
  RankedBarListTemplate: () => RankedBarListTemplate,
  RotatingSearchInput: () => RotatingSearchInput,
  SCROLL_FADE_X_CLASSES: () => SCROLL_FADE_X_CLASSES,
  ScrollArea: () => ScrollArea,
  ScrollBar: () => ScrollBar,
  ScrollLockTakeover: () => ScrollLockTakeover,
  SectionMessage: () => SectionMessage,
  SectionMessageActions: () => SectionMessageActions,
  SectionMessageContent: () => SectionMessageContent,
  SectionMessageTitle: () => SectionMessageTitle,
  SegmentedControl: () => SegmentedControl,
  SegmentedTabs: () => SegmentedTabs,
  Select: () => Select,
  SelectContent: () => SelectContent,
  SelectFilterChip: () => SelectFilterChip,
  SelectGroup: () => SelectGroup,
  SelectItem: () => SelectItem,
  SelectLabel: () => SelectLabel,
  SelectScrollDownButton: () => SelectScrollDownButton,
  SelectScrollUpButton: () => SelectScrollUpButton,
  SelectSeparator: () => SelectSeparator,
  SelectTrigger: () => SelectTrigger,
  SelectValue: () => SelectValue,
  Separator: () => Separator,
  Shimmer: () => Shimmer,
  Show: () => Show,
  SideNav: () => SideNav,
  SideNavFooter: () => SideNavFooter,
  SideNavHeader: () => SideNavHeader,
  SideNavItem: () => SideNavItem,
  SideNavSection: () => SideNavSection,
  SingleSelect: () => SingleSelect,
  SingleSelectFilterChip: () => SingleSelectFilterChip,
  Slider: () => Slider,
  Spinner: () => Spinner,
  SplitButton: () => SplitButton,
  SplitButtonItem: () => SplitButtonItem,
  Spotlight: () => Spotlight,
  SpotlightCard: () => SpotlightCard,
  Stack: () => Stack,
  StatCardSkeleton: () => StatCardSkeleton,
  StatusBadge: () => StatusBadge,
  Switch: () => Switch,
  TableRowSkeleton: () => TableRowSkeleton,
  TableToolbarActions: () => TableToolbarActions,
  Tabs: () => Tabs,
  TabsContent: () => TabsContent,
  TabsList: () => TabsList,
  TabsTrigger: () => TabsTrigger,
  Tag: () => Tag,
  TagGroup: () => TagGroup,
  Text: () => Text,
  TextFilterChip: () => TextFilterChip,
  Textarea: () => Textarea,
  TimePicker: () => TimePicker,
  Toaster: () => Toaster,
  ToolbarButton: () => ToolbarButton,
  Tooltip: () => Tooltip,
  TooltipContent: () => TooltipContent,
  TooltipProvider: () => TooltipProvider,
  TooltipTrigger: () => TooltipTrigger,
  UnderlineTabs: () => UnderlineTabs,
  VisuallyHidden: () => VisuallyHidden,
  applyColumnPreferences: () => applyColumnPreferences,
  cn: () => cn,
  defaultOptionFilter: () => defaultOptionFilter,
  elevation: () => elevation,
  formatDateOnly: () => formatDateOnly,
  formatDateStamp: () => formatDateStamp,
  formatDateTime: () => formatDateTime,
  formatMonthLabel: () => formatMonthLabel,
  formatTime: () => formatTime,
  formatTimeStamp: () => formatTimeStamp,
  formatTimestamp: () => formatTimestamp,
  formatWeekdayDate: () => formatWeekdayDate,
  frozenColumn: () => frozenColumn,
  getCheckboxTreeBranchKeys: () => getCheckboxTreeBranchKeys,
  hasRelativeRange: () => hasRelativeRange,
  isScrollLocked: () => isScrollLocked,
  parseApiDate: () => parseApiDate,
  relativeRangeToMillis: () => relativeRangeToMillis,
  toast: () => import_sonner4.toast,
  useBreakpoint: () => useBreakpoint,
  useColumnPreferences: () => useColumnPreferences,
  useFilterChipState: () => useFilterChipState,
  useFlagGroup: () => useFlagGroup,
  useForm: () => useForm,
  useScrollFade: () => useScrollFade,
  useSpotlight: () => useSpotlight
});
module.exports = __toCommonJS(index_exports);

// src/utils.ts
var import_clsx = require("clsx");
var import_tailwind_merge = require("tailwind-merge");
function cn(...inputs) {
  return (0, import_tailwind_merge.twMerge)((0, import_clsx.clsx)(inputs));
}

// src/elevation.ts
var elevation = {
  /**
   * Flat surfaces that sit ON the page and are delineated by their border:
   * Card, chart surfaces, Alert, SectionMessage, Spotlight, Skeleton.
   *
   * `shadow-xs` (one 2px blur at 5% black): the lightest lift that still reads
   * as a surface on the page, half the weight of `shadow-sm`. Chosen over
   * `shadow-none` deliberately, so cards keep a hint of depth beyond their
   * border. A call site that needs fully flat or a stronger lift passes
   * `shadow-none` / `shadow-sm` through `className`; tailwind-merge lets it win.
   */
  surface: "shadow-xs",
  /**
   * Button-shaped things: Button, IconButton, ButtonGroup segments, the
   * pagination page buttons, a table's row CTA. Just enough lift to read as
   * pressable. Ghost and link variants stay flat and do not use this.
   */
  control: "shadow-sm",
  /**
   * Anything you type into or pick from: Input, Textarea, every select
   * trigger, the date and time pickers, OTP boxes, Checkbox, Radio.
   *
   * Deliberately flat. A field is a well, not a raised object, and a form of
   * ten shadowed controls reads as clutter. Emitted as an explicit
   * `shadow-none` rather than by omitting the class so that a caller passing
   * `shadow-sm` through `className` still wins under tailwind-merge.
   */
  field: "shadow-none",
  /**
   * Things that genuinely float above the page, where depth is the signal that
   * says "this is detached and dismissible". Kept heavier than `surface` on
   * purpose — flattening these is what makes a dropdown look painted on.
   */
  tooltip: "shadow-md",
  popover: "shadow-lg",
  drawer: "shadow-xl",
  modal: "shadow-2xl"
};

// src/layout.tsx
var import_jsx_runtime = require("react/jsx-runtime");
var gapClass = {
  none: "gap-0",
  xs: "gap-1",
  sm: "gap-2",
  md: "gap-3",
  lg: "gap-4",
  xl: "gap-6"
};
var padClass = {
  none: "p-0",
  xs: "p-1",
  sm: "p-2",
  md: "p-4",
  lg: "p-6",
  xl: "p-8"
};
var padXClass = {
  none: "px-0",
  xs: "px-1",
  sm: "px-2",
  md: "px-4",
  lg: "px-6",
  xl: "px-8"
};
var padYClass = {
  none: "py-0",
  xs: "py-1",
  sm: "py-2",
  md: "py-4",
  lg: "py-6",
  xl: "py-8"
};
function Box({ as: Comp = "div", className, p = "none", px, py, ...props }) {
  const axis = px !== void 0 || py !== void 0;
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
    Comp,
    {
      className: cn(
        !axis && padClass[p],
        px !== void 0 && padXClass[px],
        py !== void 0 && padYClass[py],
        className
      ),
      ...props
    }
  );
}
function Stack({
  as: Comp = "div",
  className,
  gap = "lg",
  align = "stretch",
  ...props
}) {
  const alignCls = align === "start" ? "items-start" : align === "center" ? "items-center" : align === "end" ? "items-end" : "items-stretch";
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Comp, { className: cn("flex flex-col", gapClass[gap], alignCls, className), ...props });
}
function Inline({
  className,
  gap = "md",
  wrap = false,
  justify = "start",
  ...props
}) {
  const justifyCls = justify === "center" ? "justify-center" : justify === "end" ? "justify-end" : justify === "between" ? "justify-between" : "justify-start";
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
    "div",
    {
      className: cn("flex flex-row items-center", gapClass[gap], justifyCls, wrap && "flex-wrap", className),
      ...props
    }
  );
}

// src/grid-flex.tsx
var React = __toESM(require("react"), 1);
var import_jsx_runtime2 = require("react/jsx-runtime");
var gapClass2 = {
  none: "gap-0",
  xs: "gap-1",
  sm: "gap-2",
  md: "gap-3",
  lg: "gap-4",
  xl: "gap-6"
};
var colClass = {
  1: "grid-cols-1",
  2: "grid-cols-2",
  3: "grid-cols-3",
  4: "grid-cols-4",
  5: "grid-cols-5",
  6: "grid-cols-6",
  7: "grid-cols-7",
  8: "grid-cols-8",
  9: "grid-cols-9",
  10: "grid-cols-10",
  11: "grid-cols-11",
  12: "grid-cols-12",
  auto: "grid-cols-[repeat(auto-fit,minmax(0,1fr))]"
};
var smColClass = {
  1: "sm:grid-cols-1",
  2: "sm:grid-cols-2",
  3: "sm:grid-cols-3",
  4: "sm:grid-cols-4",
  5: "sm:grid-cols-5",
  6: "sm:grid-cols-6",
  7: "sm:grid-cols-7",
  8: "sm:grid-cols-8",
  9: "sm:grid-cols-9",
  10: "sm:grid-cols-10",
  11: "sm:grid-cols-11",
  12: "sm:grid-cols-12",
  auto: "sm:grid-cols-[repeat(auto-fit,minmax(0,1fr))]"
};
var mdColClass = {
  1: "md:grid-cols-1",
  2: "md:grid-cols-2",
  3: "md:grid-cols-3",
  4: "md:grid-cols-4",
  5: "md:grid-cols-5",
  6: "md:grid-cols-6",
  7: "md:grid-cols-7",
  8: "md:grid-cols-8",
  9: "md:grid-cols-9",
  10: "md:grid-cols-10",
  11: "md:grid-cols-11",
  12: "md:grid-cols-12",
  auto: "md:grid-cols-[repeat(auto-fit,minmax(0,1fr))]"
};
var lgColClass = {
  1: "lg:grid-cols-1",
  2: "lg:grid-cols-2",
  3: "lg:grid-cols-3",
  4: "lg:grid-cols-4",
  5: "lg:grid-cols-5",
  6: "lg:grid-cols-6",
  7: "lg:grid-cols-7",
  8: "lg:grid-cols-8",
  9: "lg:grid-cols-9",
  10: "lg:grid-cols-10",
  11: "lg:grid-cols-11",
  12: "lg:grid-cols-12",
  auto: "lg:grid-cols-[repeat(auto-fit,minmax(0,1fr))]"
};
var rowClass = {
  1: "grid-rows-1",
  2: "grid-rows-2",
  3: "grid-rows-3",
  4: "grid-rows-4",
  5: "grid-rows-5",
  6: "grid-rows-6",
  auto: "grid-rows-none"
};
var flowClass = {
  row: "grid-flow-row",
  col: "grid-flow-col",
  dense: "grid-flow-dense"
};
function resolveColClasses(cols) {
  if (cols === void 0) return "";
  if (typeof cols === "number" || cols === "auto") {
    return colClass[String(cols)] ?? "";
  }
  const { base, sm, md, lg } = cols;
  return cn(
    base !== void 0 && colClass[String(base)],
    sm !== void 0 && smColClass[String(sm)],
    md !== void 0 && mdColClass[String(md)],
    lg !== void 0 && lgColClass[String(lg)]
  );
}
var Grid = React.forwardRef(
  ({ className, cols, rows, gap = "md", flow, ...props }, ref) => {
    return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
      "div",
      {
        ref,
        className: cn(
          "grid",
          resolveColClasses(cols),
          rows !== void 0 && rowClass[String(rows)],
          gapClass2[gap],
          flow !== void 0 && flowClass[flow],
          className
        ),
        ...props
      }
    );
  }
);
Grid.displayName = "Grid";
var directionClass = {
  row: "flex-row",
  col: "flex-col",
  "row-reverse": "flex-row-reverse",
  "col-reverse": "flex-col-reverse"
};
var alignClass = {
  start: "items-start",
  center: "items-center",
  end: "items-end",
  stretch: "items-stretch",
  baseline: "items-baseline"
};
var justifyClass = {
  start: "justify-start",
  center: "justify-center",
  end: "justify-end",
  between: "justify-between",
  around: "justify-around",
  evenly: "justify-evenly"
};
var Flex = React.forwardRef(
  ({
    className,
    direction = "row",
    wrap = false,
    align = "start",
    justify = "start",
    gap = "md",
    inline = false,
    ...props
  }, ref) => {
    const wrapCls = wrap === true ? "flex-wrap" : wrap === "reverse" ? "flex-wrap-reverse" : "flex-nowrap";
    return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
      "div",
      {
        ref,
        className: cn(
          inline ? "inline-flex" : "flex",
          directionClass[direction],
          wrapCls,
          alignClass[align],
          justifyClass[justify],
          gapClass2[gap],
          className
        ),
        ...props
      }
    );
  }
);
Flex.displayName = "Flex";

// src/button.tsx
var import_lucide_react = require("lucide-react");
var import_react = require("react");
var import_jsx_runtime3 = require("react/jsx-runtime");
var variantClasses = {
  primary: `bg-primary text-primary-foreground border border-primary ${elevation.control} hover:bg-[var(--primary-hover)]`,
  secondary: `bg-muted text-foreground border border-border ${elevation.control} hover:bg-muted/85 dark:bg-muted/35 dark:text-foreground dark:border-border dark:hover:bg-muted/55`,
  ghost: "bg-transparent text-foreground border border-transparent hover:bg-muted focus-visible:bg-muted/80 active:bg-muted/90",
  danger: `bg-red-600 text-white border border-red-600 ${elevation.control} hover:bg-red-700`,
  outline: `bg-card text-foreground border border-border ${elevation.control} hover:bg-muted`,
  link: "h-auto min-h-0 rounded-md border border-transparent bg-transparent px-2 py-2 font-medium text-primary shadow-none underline-offset-4 hover:bg-primary/5 hover:underline focus-visible:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/35 disabled:pointer-events-none disabled:opacity-50 disabled:hover:bg-transparent disabled:hover:no-underline"
};
var linkSizes = {
  sm: "text-[13px]",
  md: "text-sm",
  lg: "text-[15px]"
};
var LINK_DEFAULT_SIZE = "text-[15px]";
var sizes = {
  sm: "h-9 min-h-9 px-3.5 text-xs gap-1.5 rounded-lg",
  md: "h-10 min-h-10 px-5 text-sm gap-2 rounded-lg",
  lg: "h-[3.25rem] min-h-[3.25rem] px-10 text-[15px] gap-2.5 rounded-xl"
};
var Button = (0, import_react.forwardRef)(
  ({
    variant = "primary",
    // No default here: a link tells "no size given" apart from "md" (see linkSizes).
    size: sizeProp,
    isLoading = false,
    leftIcon,
    rightIcon,
    children,
    className,
    disabled,
    ...props
  }, ref) => {
    const size = sizeProp ?? "md";
    return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
      "button",
      {
        ref,
        disabled: disabled || isLoading,
        className: cn(
          "inline-flex items-center justify-center font-medium transition-colors duration-pg-fast ease-pg-standard",
          // A button's label never wraps. Without this, a narrow button breaks
          // the line between an icon and its text — and an icon passed as a
          // child rather than through `leftIcon` sits inside the same span, so
          // it wraps with the words. Pass `whitespace-normal` in `className`
          // for the rare button that really should wrap.
          "whitespace-nowrap",
          variant !== "link" && "disabled:cursor-not-allowed disabled:opacity-50",
          variant === "link" && "justify-center",
          variant !== "link" && "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/35",
          variantClasses[variant],
          variant !== "link" && sizes[size],
          variant === "link" && (sizeProp ? linkSizes[sizeProp] : LINK_DEFAULT_SIZE),
          className
        ),
        ...props,
        children: [
          isLoading ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
            import_lucide_react.Loader2,
            {
              className: cn(
                "animate-spin",
                size === "sm" ? "size-3.5" : size === "lg" ? "size-[1.125rem]" : "size-3.5"
              )
            }
          ) : leftIcon,
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: cn(isLoading && "opacity-70"), children }),
          !isLoading && rightIcon
        ]
      }
    );
  }
);
Button.displayName = "Button";

// src/button-group.tsx
var import_lucide_react2 = require("lucide-react");
var import_react2 = require("react");
var import_jsx_runtime4 = require("react/jsx-runtime");
var ButtonGroup = (0, import_react2.forwardRef)(
  ({ orientation = "horizontal", variant, className, children, ...props }, ref) => {
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
      "div",
      {
        ref,
        role: "group",
        "data-variant": variant,
        className: cn(
          "inline-flex",
          orientation === "vertical" ? "flex-col" : "flex-row",
          // Horizontal connected borders
          orientation === "horizontal" && [
            "[&>*:not(:first-child)]:rounded-l-none",
            "[&>*:not(:last-child)]:rounded-r-none",
            "[&>*:not(:first-child)]:-ml-px"
          ],
          // Vertical connected borders
          orientation === "vertical" && [
            "[&>*:not(:first-child)]:rounded-t-none",
            "[&>*:not(:last-child)]:rounded-b-none",
            "[&>*:not(:first-child)]:-mt-px"
          ],
          className
        ),
        ...props,
        children
      }
    );
  }
);
ButtonGroup.displayName = "ButtonGroup";
var SplitButton = (0, import_react2.forwardRef)(
  ({
    label,
    onClick,
    children,
    variant = "primary",
    size = "md",
    isLoading = false,
    className,
    disabled,
    ...props
  }, ref) => {
    const [open, setOpen] = (0, import_react2.useState)(false);
    const containerRef = (0, import_react2.useRef)(null);
    function setRefs(el) {
      containerRef.current = el;
      if (typeof ref === "function") {
        ref(el);
      } else if (ref) {
        ref.current = el;
      }
    }
    (0, import_react2.useEffect)(() => {
      if (!open) return;
      function handleOutside(e) {
        if (containerRef.current && !containerRef.current.contains(e.target)) {
          setOpen(false);
        }
      }
      document.addEventListener("mousedown", handleOutside);
      return () => document.removeEventListener("mousedown", handleOutside);
    }, [open]);
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(
      "div",
      {
        ref: setRefs,
        className: cn("relative inline-flex", className),
        ...props,
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
            Button,
            {
              variant,
              size,
              isLoading,
              disabled,
              onClick,
              className: "rounded-r-none",
              children: label
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
            "button",
            {
              type: "button",
              disabled: disabled || isLoading,
              "aria-haspopup": "menu",
              "aria-expanded": open,
              onClick: () => setOpen((v) => !v),
              className: cn(
                "inline-flex items-center justify-center px-2 rounded-l-none -ml-px",
                "transition-colors duration-pg-fast ease-pg-standard",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/35",
                "disabled:cursor-not-allowed disabled:opacity-50",
                // Match variant styling
                variant === "primary" && `bg-primary text-primary-foreground border border-primary ${elevation.control} hover:bg-[var(--primary-hover)] border-l border-l-primary-foreground/20`,
                variant === "secondary" && `bg-muted text-foreground border border-border ${elevation.control} hover:bg-muted/85 dark:bg-muted/35 dark:hover:bg-muted/55 border-l-0`,
                variant === "outline" && `bg-card text-foreground border border-border ${elevation.control} hover:bg-muted border-l-0`,
                variant === "ghost" && "bg-transparent text-foreground border border-transparent hover:bg-muted border-l-0",
                variant === "danger" && `bg-red-600 text-white border border-red-600 ${elevation.control} hover:bg-red-700 border-l border-l-white/20`,
                // Size heights to match Button
                size === "sm" && "h-9 min-h-9 rounded-lg",
                size === "md" && "h-10 min-h-10 rounded-lg",
                size === "lg" && "h-[3.25rem] min-h-[3.25rem] rounded-xl"
              ),
              children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
                import_lucide_react2.ChevronDown,
                {
                  className: cn(
                    "transition-transform duration-pg-fast ease-pg-standard",
                    open && "rotate-180",
                    size === "sm" ? "size-3.5" : size === "lg" ? "size-[1.125rem]" : "size-4"
                  )
                }
              )
            }
          ),
          open && children && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
            "div",
            {
              role: "menu",
              className: cn(
                "absolute right-0 top-full mt-1 z-50",
                "bg-card border border-border rounded-lg py-1 min-w-32",
                elevation.popover
              ),
              children
            }
          )
        ]
      }
    );
  }
);
SplitButton.displayName = "SplitButton";
var SplitButtonItem = (0, import_react2.forwardRef)(
  ({ children, className, ...props }, ref) => {
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
      "button",
      {
        ref,
        role: "menuitem",
        type: "button",
        className: cn(
          "block w-full text-left px-3 py-2 text-sm text-foreground",
          "hover:bg-muted transition-colors duration-pg-fast ease-pg-standard",
          "disabled:cursor-not-allowed disabled:opacity-50",
          "focus-visible:outline-none focus-visible:bg-muted",
          className
        ),
        ...props,
        children
      }
    );
  }
);
SplitButtonItem.displayName = "SplitButtonItem";

// src/input.tsx
var React2 = __toESM(require("react"), 1);
var import_jsx_runtime5 = require("react/jsx-runtime");
var Input = React2.forwardRef(
  ({ className, type, ...props }, ref) => {
    return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
      "input",
      {
        type,
        className: cn(
          "flex h-11 min-h-11 w-full rounded-lg border border-border bg-card px-4 py-2 text-[15px] leading-tight transition-colors",
          elevation.field,
          "file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground",
          "placeholder:text-muted-foreground",
          "focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring",
          "disabled:cursor-not-allowed disabled:bg-muted/40 disabled:opacity-60",
          "read-only:bg-muted/25 read-only:text-muted-foreground",
          "aria-invalid:border-destructive aria-invalid:ring-2 aria-invalid:ring-destructive/25 dark:aria-invalid:ring-destructive/40",
          className
        ),
        ref,
        ...props
      }
    );
  }
);
Input.displayName = "Input";

// src/password-input.tsx
var React3 = __toESM(require("react"), 1);
var import_lucide_react3 = require("lucide-react");
var import_jsx_runtime6 = require("react/jsx-runtime");
var PasswordInput = React3.forwardRef(
  ({ className, ...props }, ref) => {
    const [visible, setVisible] = React3.useState(false);
    return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "relative", children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
        Input,
        {
          ref,
          type: visible ? "text" : "password",
          className: cn("pr-10", className),
          ...props
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
        "button",
        {
          type: "button",
          onClick: () => setVisible((v) => !v),
          "aria-label": visible ? "Hide password" : "Show password",
          tabIndex: -1,
          className: "absolute inset-y-0 right-0 flex w-10 items-center justify-center text-muted-foreground transition-colors hover:text-foreground",
          children: visible ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_lucide_react3.EyeOff, { size: 16 }) : /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_lucide_react3.Eye, { size: 16 })
        }
      )
    ] });
  }
);
PasswordInput.displayName = "PasswordInput";

// src/otp-input.tsx
var React4 = __toESM(require("react"), 1);
var import_jsx_runtime7 = require("react/jsx-runtime");
function OtpInput({
  value,
  onChange,
  length = 6,
  onComplete,
  disabled,
  invalid,
  autoFocus,
  "aria-label": ariaLabel = "One-time passcode"
}) {
  const refs = React4.useRef([]);
  const digits = React4.useMemo(() => {
    const arr = value.split("").slice(0, length);
    return Array.from({ length }, (_, i) => arr[i] ?? "");
  }, [value, length]);
  const emit = (next) => {
    onChange(next);
    if (next.length === length && !next.includes(" ")) onComplete?.(next);
  };
  const setAt = (index, char) => {
    const arr = digits.slice();
    arr[index] = char;
    emit(arr.join("").replace(/\s+$/g, ""));
  };
  const handleChange = (index, raw) => {
    const onlyDigits = raw.replace(/\D/g, "");
    if (!onlyDigits) {
      setAt(index, "");
      return;
    }
    const chars = onlyDigits.split("");
    const arr = digits.slice();
    let cursor = index;
    for (const c of chars) {
      if (cursor >= length) break;
      arr[cursor] = c;
      cursor += 1;
    }
    emit(arr.join(""));
    refs.current[Math.min(cursor, length - 1)]?.focus();
  };
  const handleKeyDown = (index, e) => {
    if (e.key === "Backspace") {
      e.preventDefault();
      if (digits[index]) {
        setAt(index, "");
      } else if (index > 0) {
        refs.current[index - 1]?.focus();
        setAt(index - 1, "");
      }
    } else if (e.key === "ArrowLeft" && index > 0) {
      refs.current[index - 1]?.focus();
    } else if (e.key === "ArrowRight" && index < length - 1) {
      refs.current[index + 1]?.focus();
    }
  };
  const handlePaste = (e) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, length);
    if (!pasted) return;
    emit(pasted);
    refs.current[Math.min(pasted.length, length - 1)]?.focus();
  };
  return /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "flex gap-2", role: "group", "aria-label": ariaLabel, children: digits.map((digit, i) => /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
    "input",
    {
      ref: (el) => {
        refs.current[i] = el;
      },
      type: "text",
      inputMode: "numeric",
      autoComplete: i === 0 ? "one-time-code" : "off",
      maxLength: length,
      value: digit,
      disabled,
      "aria-invalid": invalid || void 0,
      autoFocus: autoFocus && i === 0,
      onChange: (e) => handleChange(i, e.target.value),
      onKeyDown: (e) => handleKeyDown(i, e),
      onPaste: handlePaste,
      className: cn(
        "h-12 w-11 rounded-lg border bg-card text-center text-lg font-semibold text-foreground transition-colors",
        elevation.field,
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/35 focus-visible:border-primary",
        "disabled:cursor-not-allowed disabled:opacity-50",
        invalid ? "border-destructive ring-destructive/20" : "border-input"
      )
    },
    i
  )) });
}

// src/checkbox-select.tsx
var React6 = __toESM(require("react"), 1);
var PopoverPrimitive = __toESM(require("@radix-ui/react-popover"), 1);
var CheckboxPrimitive = __toESM(require("@radix-ui/react-checkbox"), 1);
var import_lucide_react4 = require("lucide-react");

// src/option-filter.ts
function defaultOptionFilter(option, query) {
  const q = query.toLowerCase();
  return option.label.toLowerCase().includes(q) || option.value.toLowerCase().includes(q);
}
function filterOptions(options, query, filter) {
  const q = query.trim();
  if (!q) return options;
  const match = filter ?? defaultOptionFilter;
  return options.filter((o) => match(o, q));
}

// src/scroll-lock.tsx
var React5 = __toESM(require("react"), 1);
var import_react_remove_scroll = require("react-remove-scroll");
var import_jsx_runtime8 = require("react/jsx-runtime");
function isScrollLocked() {
  return typeof document !== "undefined" && document.body.hasAttribute("data-scroll-locked");
}
function ScrollLockTakeover({ children }) {
  const [active] = React5.useState(isScrollLocked);
  if (!active) return /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(import_jsx_runtime8.Fragment, { children });
  return /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(import_react_remove_scroll.RemoveScroll, { removeScrollBar: false, allowPinchZoom: true, "data-scroll-lock-takeover": "", children });
}

// src/checkbox-select.tsx
var import_jsx_runtime9 = require("react/jsx-runtime");
function getTriggerLabel(value, options, placeholder, maxDisplay) {
  if (value.length === 0) return placeholder;
  if (value.length === options.length) return "All";
  if (value.length <= maxDisplay) {
    const labels = value.map((v) => options.find((o) => o.value === v)?.label ?? v).filter(Boolean);
    return labels.join(", ");
  }
  return `${value.length} selected`;
}
var CheckboxSelect = React6.forwardRef(
  ({
    options,
    value,
    onChange,
    placeholder = "Select options",
    showSearch = false,
    searchPlaceholder = "Search...",
    filterOption,
    disabled = false,
    maxDisplay = 2,
    className
  }, ref) => {
    const [open, setOpen] = React6.useState(false);
    const [search, setSearch] = React6.useState("");
    const filtered = React6.useMemo(
      () => filterOptions(options, search, filterOption),
      [options, search, filterOption]
    );
    const allFilteredValues = filtered.filter((o) => !o.disabled).map((o) => o.value);
    const allFilteredSelected = allFilteredValues.length > 0 && allFilteredValues.every((v) => value.includes(v));
    const someFilteredSelected = allFilteredValues.some((v) => value.includes(v));
    function handleSelectAll() {
      if (allFilteredSelected) {
        onChange(value.filter((v) => !allFilteredValues.includes(v)));
      } else {
        const merged = Array.from(/* @__PURE__ */ new Set([...value, ...allFilteredValues]));
        onChange(merged);
      }
    }
    function handleClearAll() {
      onChange(value.filter((v) => !allFilteredValues.includes(v)));
    }
    function handleToggle(optValue) {
      if (value.includes(optValue)) {
        onChange(value.filter((v) => v !== optValue));
      } else {
        onChange([...value, optValue]);
      }
    }
    const triggerLabel = getTriggerLabel(value, options, placeholder, maxDisplay);
    const hasSelection = value.length > 0;
    return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(PopoverPrimitive.Root, { open, onOpenChange: setOpen, children: [
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(PopoverPrimitive.Trigger, { asChild: true, children: /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(
        "button",
        {
          ref,
          type: "button",
          disabled,
          "aria-expanded": open,
          "aria-haspopup": "listbox",
          className: cn(
            "flex h-11 w-full items-center justify-between gap-2.5 rounded-lg border border-border bg-card px-4 py-2 text-[15px] outline-none",
            elevation.field,
            "transition-colors duration-pg-fast ease-pg-standard",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/35",
            "disabled:cursor-not-allowed disabled:opacity-50",
            hasSelection ? "text-foreground" : "text-muted-foreground",
            className
          ),
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("span", { className: "truncate", children: triggerLabel }),
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
              import_lucide_react4.ChevronDown,
              {
                className: cn(
                  "h-4 w-4 shrink-0 text-muted-foreground opacity-70 transition-transform duration-pg-fast ease-pg-standard",
                  open && "rotate-180"
                )
              }
            )
          ]
        }
      ) }),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(PopoverPrimitive.Portal, { children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(ScrollLockTakeover, { children: /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(
        PopoverPrimitive.Content,
        {
          align: "start",
          sideOffset: 6,
          collisionPadding: 8,
          className: cn(
            "z-[120] min-w-[var(--radix-popover-trigger-width)] w-full rounded-xl border border-border bg-popover text-popover-foreground outline-none p-1",
            elevation.popover,
            "data-[state=open]:opacity-100 data-[state=closed]:opacity-0 transition-opacity duration-150"
          ),
          children: [
            showSearch && /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "relative mb-1 px-1 pt-1", children: [
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_lucide_react4.Search, { className: "pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" }),
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
                "input",
                {
                  type: "text",
                  value: search,
                  onChange: (e) => setSearch(e.target.value),
                  placeholder: searchPlaceholder,
                  "aria-label": searchPlaceholder,
                  className: cn(
                    "flex h-9 w-full rounded-md border border-border bg-card pl-8 pr-3 text-sm placeholder:text-muted-foreground",
                    elevation.field,
                    "transition-colors duration-pg-fast ease-pg-standard",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/35"
                  )
                }
              )
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "flex items-center justify-between px-2 py-1.5", children: [
              /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
                "button",
                {
                  type: "button",
                  onClick: handleSelectAll,
                  className: cn(
                    "text-xs font-medium transition-colors duration-pg-fast ease-pg-standard",
                    allFilteredSelected ? "text-primary hover:text-primary/80" : someFilteredSelected ? "text-primary hover:text-primary/80" : "text-muted-foreground hover:text-foreground"
                  ),
                  children: allFilteredSelected ? "Deselect all" : "Select all"
                }
              ),
              value.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
                "button",
                {
                  type: "button",
                  onClick: handleClearAll,
                  className: "text-xs font-medium text-muted-foreground transition-colors duration-pg-fast ease-pg-standard hover:text-foreground",
                  children: "Clear"
                }
              )
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "my-0.5 h-px bg-border mx-1" }),
            /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "overflow-y-auto overscroll-contain py-0.5 max-h-[min(15rem,var(--radix-popover-content-available-height,15rem))]", children: filtered.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "px-3 py-6 text-center text-sm text-muted-foreground", children: "No options found." }) : filtered.map((option) => {
              const checked = value.includes(option.value);
              return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)(
                "div",
                {
                  role: "option",
                  "aria-selected": checked,
                  "aria-disabled": option.disabled,
                  onClick: () => !option.disabled && handleToggle(option.value),
                  className: cn(
                    "flex items-center gap-2.5 px-3 py-2 rounded-md text-sm select-none",
                    "transition-colors duration-pg-fast ease-pg-standard",
                    option.disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer hover:bg-muted"
                  ),
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
                      CheckboxPrimitive.Root,
                      {
                        checked,
                        disabled: option.disabled,
                        onCheckedChange: () => !option.disabled && handleToggle(option.value),
                        onClick: (e) => e.stopPropagation(),
                        className: cn(
                          "peer h-4 w-4 shrink-0 rounded-md border border-border bg-card",
                          elevation.field,
                          "transition-colors duration-pg-fast ease-pg-standard",
                          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/35",
                          "disabled:cursor-not-allowed disabled:opacity-50",
                          "data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                        ),
                        children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(CheckboxPrimitive.Indicator, { className: "flex items-center justify-center text-primary-foreground", children: /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(import_lucide_react4.Check, { className: "size-3", strokeWidth: 3 }) })
                      }
                    ),
                    /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(
                      "span",
                      {
                        className: cn(
                          "leading-none",
                          checked ? "text-foreground" : "text-foreground"
                        ),
                        children: option.label
                      }
                    )
                  ]
                },
                option.value
              );
            }) })
          ]
        }
      ) }) })
    ] });
  }
);
CheckboxSelect.displayName = "CheckboxSelect";

// src/single-select.tsx
var React7 = __toESM(require("react"), 1);
var PopoverPrimitive2 = __toESM(require("@radix-ui/react-popover"), 1);
var import_lucide_react5 = require("lucide-react");
var import_jsx_runtime10 = require("react/jsx-runtime");
var SingleSelect = React7.forwardRef(
  ({
    id,
    options,
    value,
    onChange,
    placeholder = "Select an option",
    showSearch,
    searchThreshold = 8,
    searchPlaceholder = "Search...",
    filterOption,
    clearable = false,
    emptyText = "No options found.",
    disabled = false,
    invalid = false,
    className
  }, ref) => {
    const [open, setOpen] = React7.useState(false);
    const [search, setSearch] = React7.useState("");
    const searchRef = React7.useRef(null);
    const searchable = showSearch ?? options.length >= searchThreshold;
    const filtered = React7.useMemo(
      () => searchable ? filterOptions(options, search, filterOption) : options,
      [options, search, filterOption, searchable]
    );
    const selected = options.find((o) => o.value === value);
    function close() {
      setOpen(false);
      setSearch("");
    }
    function pick(next) {
      onChange(next);
      close();
    }
    return /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(
      PopoverPrimitive2.Root,
      {
        open,
        onOpenChange: (next) => next ? setOpen(true) : close(),
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(PopoverPrimitive2.Trigger, { asChild: true, children: /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(
            "button",
            {
              ref,
              id,
              type: "button",
              disabled,
              "aria-expanded": open,
              "aria-haspopup": "listbox",
              "aria-invalid": invalid || void 0,
              className: cn(
                "flex h-11 w-full items-center justify-between gap-2.5 rounded-lg border border-border bg-card px-4 py-2 text-[15px] outline-none",
                elevation.field,
                "transition-colors duration-pg-fast ease-pg-standard",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/35",
                "aria-invalid:border-destructive aria-invalid:ring-2 aria-invalid:ring-destructive/25 dark:aria-invalid:ring-destructive/40",
                "disabled:cursor-not-allowed disabled:opacity-50",
                selected ? "text-foreground" : "text-muted-foreground",
                className
              ),
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("span", { className: "flex min-w-0 items-center gap-2 truncate", children: [
                  selected?.icon,
                  /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: "truncate", children: selected?.label ?? placeholder })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
                  import_lucide_react5.ChevronDown,
                  {
                    className: cn(
                      "h-4 w-4 shrink-0 text-muted-foreground opacity-70 transition-transform duration-pg-fast ease-pg-standard",
                      open && "rotate-180"
                    )
                  }
                )
              ]
            }
          ) }),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(PopoverPrimitive2.Portal, { children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(ScrollLockTakeover, { children: /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(
            PopoverPrimitive2.Content,
            {
              align: "start",
              sideOffset: 6,
              collisionPadding: 8,
              className: cn(
                "z-[120] min-w-[var(--radix-popover-trigger-width)] w-full rounded-xl border border-border bg-popover text-popover-foreground outline-none p-1",
                elevation.popover,
                "data-[state=open]:opacity-100 data-[state=closed]:opacity-0 transition-opacity duration-150"
              ),
              children: [
                searchable && /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "relative mb-1 px-1 pt-1", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(import_lucide_react5.Search, { className: "pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" }),
                  /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
                    "input",
                    {
                      type: "text",
                      value: search,
                      onChange: (e) => setSearch(e.target.value),
                      placeholder: searchPlaceholder,
                      "aria-label": searchPlaceholder,
                      className: cn(
                        "flex h-9 w-full rounded-md border border-border bg-card pl-8 pr-3 text-sm placeholder:text-muted-foreground",
                        elevation.field,
                        "transition-colors duration-pg-fast ease-pg-standard",
                        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/35"
                      )
                    }
                  )
                ] }),
                clearable && value !== "" && /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(import_jsx_runtime10.Fragment, { children: [
                  /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
                    "button",
                    {
                      type: "button",
                      onClick: () => pick(""),
                      className: "w-full rounded-md px-3 py-1.5 text-left text-xs font-medium text-muted-foreground transition-colors duration-pg-fast ease-pg-standard hover:bg-muted hover:text-foreground",
                      children: "Clear"
                    }
                  ),
                  /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "my-0.5 h-px bg-border mx-1" })
                ] }),
                /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
                  "div",
                  {
                    role: "listbox",
                    className: "overflow-y-auto overscroll-contain py-0.5 max-h-[min(15rem,var(--radix-popover-content-available-height,15rem))]",
                    children: filtered.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "px-3 py-6 text-center text-sm text-muted-foreground", children: emptyText }) : filtered.map((option) => {
                      const isSelected = option.value === value;
                      return /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(
                        "div",
                        {
                          role: "option",
                          "aria-selected": isSelected,
                          "aria-disabled": option.disabled,
                          onClick: () => !option.disabled && pick(option.value),
                          className: cn(
                            "flex items-center gap-2.5 px-3 py-2 rounded-md text-sm select-none",
                            "transition-colors duration-pg-fast ease-pg-standard",
                            option.disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer hover:bg-muted",
                            isSelected && "bg-muted"
                          ),
                          children: [
                            option.icon,
                            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: "min-w-0 flex-1 truncate leading-none", children: option.label }),
                            isSelected && /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(import_lucide_react5.Check, { className: "size-3.5 shrink-0 text-primary", strokeWidth: 3 })
                          ]
                        },
                        option.value
                      );
                    })
                  }
                )
              ]
            }
          ) }) })
        ]
      }
    );
  }
);
SingleSelect.displayName = "SingleSelect";

// src/textarea.tsx
var React8 = __toESM(require("react"), 1);
var import_jsx_runtime11 = require("react/jsx-runtime");
var BLOCK_CHROME = "1.5rem + 2px";
var rowsHeight = (rows) => `calc(${rows} * 1lh + ${BLOCK_CHROME})`;
function autoResizeStyle(autoResize, minRows, maxRows) {
  if (!autoResize) return void 0;
  return {
    // Not in every React CSSProperties version yet, hence the cast.
    ...{ fieldSizing: "content" },
    minHeight: rowsHeight(minRows),
    ...maxRows === void 0 ? {} : { maxHeight: rowsHeight(maxRows) }
  };
}
var Textarea = React8.forwardRef(
  ({ className, style, autoResize = false, minRows = 3, maxRows, ...props }, ref) => {
    return /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
      "textarea",
      {
        className: cn(
          "flex w-full rounded-lg border border-border bg-card px-4 py-3 text-[15px] leading-relaxed transition-colors",
          // The fixed floor would fight minRows; a dragged height would fight the content.
          autoResize ? "resize-none" : "min-h-[5.5rem]",
          elevation.field,
          "placeholder:text-muted-foreground",
          "focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring",
          "disabled:cursor-not-allowed disabled:opacity-50",
          "aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40",
          className
        ),
        style: autoResize ? { ...autoResizeStyle(true, minRows, maxRows), ...style } : style,
        ref,
        ...props
      }
    );
  }
);
Textarea.displayName = "Textarea";

// src/label.tsx
var React9 = __toESM(require("react"), 1);
var LabelPrimitive = __toESM(require("@radix-ui/react-label"), 1);
var import_class_variance_authority = require("class-variance-authority");
var import_jsx_runtime12 = require("react/jsx-runtime");
var labelVariants = (0, import_class_variance_authority.cva)(
  "text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
);
var Label = React9.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(LabelPrimitive.Root, { ref, className: cn(labelVariants(), className), ...props }));
Label.displayName = LabelPrimitive.Root.displayName;

// src/checkbox.tsx
var React10 = __toESM(require("react"), 1);
var CheckboxPrimitive2 = __toESM(require("@radix-ui/react-checkbox"), 1);
var import_lucide_react6 = require("lucide-react");
var import_jsx_runtime13 = require("react/jsx-runtime");
var sizeClasses = {
  sm: "h-3.5 w-3.5 rounded",
  md: "h-4 w-4 rounded-md",
  lg: "h-[1.125rem] w-[1.125rem] rounded-md"
};
var iconSizes = {
  sm: "size-2.5",
  md: "size-3",
  lg: "size-3.5"
};
var Checkbox = React10.forwardRef(({ className, size = "md", ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(
  CheckboxPrimitive2.Root,
  {
    ref,
    className: cn(
      "peer shrink-0 border border-border bg-card transition-colors duration-pg-fast ease-pg-standard",
      elevation.field,
      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/35",
      "disabled:cursor-not-allowed disabled:opacity-50",
      "data-[state=checked]:bg-primary data-[state=checked]:border-primary",
      "data-[state=indeterminate]:bg-primary data-[state=indeterminate]:border-primary",
      sizeClasses[size],
      className
    ),
    ...props,
    children: /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(CheckboxPrimitive2.Indicator, { className: "flex items-center justify-center text-primary-foreground", children: props.checked === "indeterminate" ? /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(import_lucide_react6.Minus, { className: iconSizes[size], strokeWidth: 3 }) : /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(import_lucide_react6.Check, { className: iconSizes[size], strokeWidth: 3 }) })
  }
));
Checkbox.displayName = CheckboxPrimitive2.Root.displayName;

// src/checkbox-tree.tsx
var React11 = __toESM(require("react"), 1);
var import_lucide_react8 = require("lucide-react");

// src/empty-state.tsx
var import_lucide_react7 = require("lucide-react");
var import_jsx_runtime14 = require("react/jsx-runtime");
function EmptyState({
  icon: Icon2 = import_lucide_react7.Inbox,
  title,
  description,
  action,
  className
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { className: cn("flex flex-col items-center justify-center py-16 px-4 text-center", className), children: [
    /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("div", { className: "w-14 h-14 rounded-2xl bg-slate-100 flex items-center justify-center mb-4", children: /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(Icon2, { className: "w-6 h-6 text-slate-400" }) }),
    /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("h3", { className: "text-sm font-semibold text-slate-700 mb-1", children: title }),
    description && /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("p", { className: "text-xs text-slate-500 max-w-xs leading-relaxed", children: description }),
    action && /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("div", { className: "mt-4", children: action })
  ] });
}

// src/checkbox-tree.tsx
var import_jsx_runtime15 = require("react/jsx-runtime");
function collectLeaves(node, out = []) {
  if (!node.children?.length) out.push(node.key);
  else node.children.forEach((child) => collectLeaves(child, out));
  return out;
}
var plainLabel = (node) => typeof node.label === "string" ? node.label : node.key;
function textOf(node) {
  const label = typeof node.label === "string" ? node.label : "";
  return `${node.searchText ?? label} ${node.key}`.toLowerCase();
}
function filterTree(nodes, term) {
  const out = [];
  for (const node of nodes) {
    if (textOf(node).includes(term)) {
      out.push(node);
      continue;
    }
    if (node.children?.length) {
      const children = filterTree(node.children, term);
      if (children.length) out.push({ ...node, children });
    }
  }
  return out;
}
function flattenLeaves(nodes, path = [], out = []) {
  for (const node of nodes) {
    if (node.children?.length) flattenLeaves(node.children, [...path, plainLabel(node)], out);
    else out.push({ node, path });
  }
  return out;
}
function getCheckboxTreeBranchKeys(nodes, pick = () => true, out = /* @__PURE__ */ new Set()) {
  for (const node of nodes) {
    if (!node.children?.length) continue;
    if (pick(node, collectLeaves(node))) out.add(node.key);
    getCheckboxTreeBranchKeys(node.children, pick, out);
  }
  return out;
}
function CheckboxTree({
  nodes,
  checkedKeys,
  onCheckedChange,
  searchable = true,
  searchPlaceholder = "Search",
  query,
  searchLayout = "tree",
  defaultExpanded = "none",
  expandedKeys,
  onExpandedChange,
  showCounts = true,
  leafColumns = 1,
  emptyTitle = "Nothing found",
  emptyDescription,
  bordered = true,
  idPrefix,
  className
}) {
  const autoId = React11.useId();
  const prefix = idPrefix ?? autoId;
  const readOnly = !onCheckedChange;
  const checked = React11.useMemo(
    () => checkedKeys instanceof Set ? checkedKeys : new Set(checkedKeys),
    [checkedKeys]
  );
  const [ownSearch, setOwnSearch] = React11.useState("");
  const [ownExpanded, setOwnExpanded] = React11.useState(() => {
    if (defaultExpanded === "all") return getCheckboxTreeBranchKeys(nodes);
    if (defaultExpanded === "checked") {
      return getCheckboxTreeBranchKeys(nodes, (_node, leaves) => leaves.some((leaf) => checked.has(leaf)));
    }
    return /* @__PURE__ */ new Set();
  });
  const expanded = expandedKeys ?? ownExpanded;
  const term = (query ?? ownSearch).trim().toLowerCase();
  const visible = term ? filterTree(nodes, term) : nodes;
  const setLeaves = (leaves, on) => {
    if (!onCheckedChange) return;
    const next = new Set(checked);
    leaves.forEach((leaf) => on ? next.add(leaf) : next.delete(leaf));
    onCheckedChange([...next]);
  };
  const toggleOpen = (key) => {
    const next = new Set(expanded);
    if (next.has(key)) next.delete(key);
    else next.add(key);
    if (onExpandedChange) onExpandedChange(next);
    if (!expandedKeys) setOwnExpanded(next);
  };
  const box = (id, state, leaves, label) => /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(
    Checkbox,
    {
      id,
      checked: state,
      onCheckedChange: (next) => setLeaves(leaves, next === true),
      tabIndex: readOnly ? -1 : void 0,
      "aria-readonly": readOnly || void 0,
      "aria-label": label,
      className: cn(readOnly && "pointer-events-none")
    }
  );
  const leafRow = (node, id, path) => {
    const isChecked = checked.has(node.key);
    return /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(
      "div",
      {
        role: "treeitem",
        "aria-selected": isChecked,
        className: cn(
          "flex min-w-0 items-start gap-2 rounded-md px-1.5 py-1 max-md:min-h-11 max-md:items-center",
          isChecked && "bg-accent"
        ),
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("span", { className: "mt-0.5 max-md:mt-0", children: box(id, isChecked, [node.key], plainLabel(node)) }),
          /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(
            "label",
            {
              htmlFor: id,
              title: node.title,
              className: cn(
                "flex min-w-0 flex-col text-[13px] text-foreground",
                isChecked && "font-medium",
                !readOnly && "cursor-pointer"
              ),
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("span", { className: "break-words", children: node.label }),
                path && path.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("span", { className: "truncate text-xs font-normal text-muted-foreground", children: path.join(" / ") })
              ]
            }
          )
        ]
      },
      node.key
    );
  };
  const renderNode = (node, path) => {
    const depth = path.split("-").length - 1;
    const id = `${prefix}-${path}`;
    if (!node.children?.length) return leafRow(node, id);
    const leaves = collectLeaves(node);
    const picked = leaves.filter((leaf) => checked.has(leaf)).length;
    const state = picked === 0 ? false : picked === leaves.length ? true : "indeterminate";
    const open = !!term || expanded.has(node.key);
    const allLeafChildren = node.children.every((child) => !child.children?.length);
    return /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { role: "treeitem", "aria-expanded": open, "aria-selected": state === true, children: [
      /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { className: "flex min-w-0 items-center gap-1.5 py-1 max-md:min-h-11", children: [
        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(
          "button",
          {
            type: "button",
            onClick: () => toggleOpen(node.key),
            disabled: !!term,
            "aria-label": open ? `Collapse ${plainLabel(node)}` : `Expand ${plainLabel(node)}`,
            className: "flex h-5 w-5 shrink-0 items-center justify-center rounded text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/35 disabled:cursor-default max-md:h-10 max-md:w-10",
            children: /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(import_lucide_react8.ChevronRight, { className: cn("h-3.5 w-3.5 transition-transform duration-pg-fast ease-pg-standard", open && "rotate-90") })
          }
        ),
        box(id, state, leaves, plainLabel(node)),
        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(
          "label",
          {
            htmlFor: id,
            title: node.title,
            className: cn(
              "min-w-0 break-words text-[13px] text-foreground",
              depth === 0 && "font-medium",
              !readOnly && "cursor-pointer"
            ),
            children: node.label
          }
        ),
        showCounts && /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(
          "span",
          {
            className: cn(
              "shrink-0 text-xs tabular-nums",
              picked > 0 ? "font-medium text-primary" : "text-muted-foreground"
            ),
            children: [
              picked,
              "/",
              leaves.length
            ]
          }
        )
      ] }),
      open && /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(
        "div",
        {
          role: "group",
          className: cn(
            "pl-[3.25rem] max-md:pl-6",
            allLeafChildren && leafColumns === 2 && "grid grid-cols-1 gap-x-3 sm:grid-cols-2"
          ),
          children: node.children.map((child, i) => renderNode(child, `${path}-${i}`))
        }
      )
    ] }, node.key);
  };
  const flat = term && searchLayout === "flat" ? flattenLeaves(visible) : null;
  const isEmpty = flat ? flat.length === 0 : visible.length === 0;
  return /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { className: cn("space-y-3", className), children: [
    searchable && /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(
      Input,
      {
        placeholder: searchPlaceholder,
        value: query ?? ownSearch,
        onChange: (e) => setOwnSearch(e.target.value),
        className: "h-8 max-md:h-11 max-md:text-base",
        "aria-label": searchPlaceholder,
        readOnly: query !== void 0
      }
    ),
    isEmpty ? /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(EmptyState, { icon: import_lucide_react8.SearchX, title: emptyTitle, description: emptyDescription, className: "py-10" }) : /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(
      "div",
      {
        role: "tree",
        "aria-multiselectable": true,
        className: cn(bordered && "rounded-lg border border-border px-3 py-1.5"),
        children: flat ? flat.map(({ node, path }, i) => leafRow(node, `${prefix}-flat-${i}`, path)) : visible.map((node, i) => renderNode(node, String(i)))
      }
    )
  ] });
}

// src/segmented-control.tsx
var RadioGroupPrimitive = __toESM(require("@radix-ui/react-radio-group"), 1);
var import_jsx_runtime16 = require("react/jsx-runtime");
var sizes2 = {
  sm: { root: "h-7 p-0.5 max-md:h-auto", item: "h-6 px-2 text-[11px] max-md:h-10 max-md:px-3 max-md:text-xs" },
  md: { root: "h-9 p-0.5 max-md:h-auto", item: "h-8 px-3 text-xs max-md:h-10" }
};
function SegmentedControl({
  options,
  value,
  onValueChange,
  label,
  size = "md",
  disabled,
  invalid,
  className
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(
    RadioGroupPrimitive.Root,
    {
      value,
      onValueChange: (next) => onValueChange(next),
      "aria-label": label,
      "aria-invalid": invalid || void 0,
      disabled,
      orientation: "horizontal",
      className: cn(
        "inline-flex shrink-0 items-center gap-0.5 rounded-lg border border-border bg-muted/40",
        invalid && "border-destructive",
        sizes2[size].root,
        className
      ),
      children: options.map((option) => /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(
        RadioGroupPrimitive.Item,
        {
          value: option.value,
          disabled: option.disabled,
          className: cn(
            "inline-flex items-center justify-center whitespace-nowrap rounded-md font-medium text-muted-foreground transition-colors",
            "hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50",
            "disabled:pointer-events-none disabled:opacity-50",
            option.tone === "destructive" ? "data-[state=checked]:bg-destructive data-[state=checked]:text-destructive-foreground data-[state=checked]:shadow-sm" : "data-[state=checked]:bg-card data-[state=checked]:text-foreground data-[state=checked]:shadow-sm",
            sizes2[size].item
          ),
          children: option.label
        },
        option.value
      ))
    }
  );
}

// src/radio-group.tsx
var React12 = __toESM(require("react"), 1);
var RadioGroupPrimitive2 = __toESM(require("@radix-ui/react-radio-group"), 1);
var import_jsx_runtime17 = require("react/jsx-runtime");
var RadioGroup = React12.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
  RadioGroupPrimitive2.Root,
  {
    ref,
    className: cn("flex flex-col gap-2", className),
    ...props
  }
));
RadioGroup.displayName = RadioGroupPrimitive2.Root.displayName;
var RadioGroupItem = React12.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(
  RadioGroupPrimitive2.Item,
  {
    ref,
    className: cn(
      "size-4 shrink-0 rounded-full border border-border bg-card",
      elevation.field,
      "transition-colors duration-pg-fast ease-pg-standard",
      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/35",
      "data-[state=checked]:border-primary",
      "disabled:cursor-not-allowed disabled:opacity-50",
      className
    ),
    ...props,
    children: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(RadioGroupPrimitive2.Indicator, { className: "flex items-center justify-center", children: /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "block size-2 rounded-full bg-primary" }) })
  }
));
RadioGroupItem.displayName = RadioGroupPrimitive2.Item.displayName;

// src/switch.tsx
var React13 = __toESM(require("react"), 1);
var SwitchPrimitive = __toESM(require("@radix-ui/react-switch"), 1);
var import_class_variance_authority2 = require("class-variance-authority");
var import_jsx_runtime18 = require("react/jsx-runtime");
var switchRootVariants = (0, import_class_variance_authority2.cva)(
  [
    "peer inline-flex shrink-0 cursor-pointer items-center rounded-full border border-transparent",
    "transition-colors duration-pg-fast ease-pg-standard",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/35",
    "disabled:cursor-not-allowed disabled:opacity-50",
    "data-[state=unchecked]:bg-muted data-[state=unchecked]:border-border",
    "data-[state=checked]:bg-primary data-[state=checked]:border-transparent"
  ],
  {
    variants: {
      size: {
        sm: "h-5 w-9",
        md: "h-6 w-11",
        lg: "h-7 w-[3.25rem]"
      }
    },
    defaultVariants: {
      size: "md"
    }
  }
);
var switchThumbVariants = (0, import_class_variance_authority2.cva)(
  [
    "pointer-events-none block rounded-full bg-white",
    elevation.control,
    "transition-transform duration-pg-fast ease-pg-standard",
    "ring-0"
  ],
  {
    variants: {
      size: {
        sm: "size-3.5 data-[state=checked]:translate-x-4 data-[state=unchecked]:translate-x-0.5",
        md: "size-4.5 data-[state=checked]:translate-x-5 data-[state=unchecked]:translate-x-0.5",
        lg: "size-5.5 data-[state=checked]:translate-x-6 data-[state=unchecked]:translate-x-0.5"
      }
    },
    defaultVariants: {
      size: "md"
    }
  }
);
var Switch = React13.forwardRef(({ className, size, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(
  SwitchPrimitive.Root,
  {
    ref,
    className: cn(switchRootVariants({ size }), className),
    ...props,
    children: /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(SwitchPrimitive.Thumb, { className: cn(switchThumbVariants({ size })) })
  }
));
Switch.displayName = SwitchPrimitive.Root.displayName;

// src/slider.tsx
var React14 = __toESM(require("react"), 1);
var SliderPrimitive = __toESM(require("@radix-ui/react-slider"), 1);
var import_jsx_runtime19 = require("react/jsx-runtime");
var Slider = React14.forwardRef(
  ({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)(
    SliderPrimitive.Root,
    {
      ref,
      className: cn("relative flex w-full touch-none select-none items-center", className),
      ...props,
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(SliderPrimitive.Track, { className: "relative h-1.5 w-full grow overflow-hidden rounded-full bg-muted", children: /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(SliderPrimitive.Range, { className: "absolute h-full bg-primary" }) }),
        /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(SliderPrimitive.Thumb, { className: cn(
          "block h-[18px] w-[18px] rounded-full border-2 border-primary bg-card transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/35 disabled:pointer-events-none disabled:opacity-50",
          elevation.control
        ) })
      ]
    }
  )
);
Slider.displayName = SliderPrimitive.Root.displayName;

// src/form.tsx
var React15 = __toESM(require("react"), 1);
var import_lucide_react9 = require("lucide-react");
var import_jsx_runtime20 = require("react/jsx-runtime");
function useForm(fields = {}) {
  const initial = Object.fromEntries(Object.entries(fields).map(([k, v]) => [k, v.defaultValue ?? ""]));
  const [values, setValues] = React15.useState(initial);
  const [errors, setErrors] = React15.useState({});
  function validate(name, value) {
    const rules = fields[name]?.rules;
    if (!rules) return void 0;
    if (rules.required && !value.trim()) return typeof rules.required === "string" ? rules.required : "This field is required";
    if (rules.minLength && value.length < rules.minLength.value) return rules.minLength.message;
    if (rules.maxLength && value.length > rules.maxLength.value) return rules.maxLength.message;
    if (rules.pattern && !rules.pattern.value.test(value)) return rules.pattern.message;
    if (rules.validate) return rules.validate(value);
  }
  const register = (name) => ({
    name,
    id: name,
    value: values[name] ?? "",
    onChange: (e) => setValues((v) => ({ ...v, [name]: e.target.value })),
    onBlur: () => {
      const err = validate(name, values[name] ?? "");
      setErrors((e) => err ? { ...e, [name]: err } : (({ [name]: _, ...rest }) => rest)(e));
    }
  });
  const handleSubmit = (onValid, onInvalid) => (e) => {
    e.preventDefault();
    const newErrors = {};
    for (const [name] of Object.entries(fields)) {
      const err = validate(name, values[name] ?? "");
      if (err) newErrors[name] = err;
    }
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      onInvalid?.(newErrors);
    } else {
      setErrors({});
      onValid(values);
    }
  };
  return {
    values,
    errors,
    register,
    handleSubmit,
    setError: (name, msg) => setErrors((e) => ({ ...e, [name]: msg })),
    clearError: (name) => setErrors((e) => (({ [name]: _, ...rest }) => rest)(e)),
    reset: () => {
      setValues(initial);
      setErrors({});
    },
    setValue: (name, value) => setValues((v) => ({ ...v, [name]: value }))
  };
}
var Form = React15.forwardRef(
  ({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("form", { ref, className: cn("space-y-4", className), ...props })
);
Form.displayName = "Form";
var FormItem = React15.forwardRef(
  ({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("div", { ref, className: cn("flex flex-col gap-1.5", className), ...props })
);
FormItem.displayName = "FormItem";
var FormLabel = React15.forwardRef(
  ({ className, required, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("label", { ref, className: cn("text-sm font-medium text-foreground", className), ...props, children: [
    children,
    required && /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("span", { className: "ml-1 text-destructive", children: "*" })
  ] })
);
FormLabel.displayName = "FormLabel";
var FormControl = React15.forwardRef(
  ({ ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("div", { ref, ...props })
);
FormControl.displayName = "FormControl";
var FormDescription = React15.forwardRef(
  ({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("p", { ref, className: cn("text-xs text-muted-foreground", className), ...props })
);
FormDescription.displayName = "FormDescription";
var FormError = React15.forwardRef(
  ({ className, children, ...props }, ref) => children ? /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("p", { ref, className: cn("flex items-center gap-1 text-xs text-destructive", className), ...props, children: [
    /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(import_lucide_react9.AlertCircle, { className: "size-3 shrink-0" }),
    children
  ] }) : null
);
FormError.displayName = "FormError";
var FormField = React15.forwardRef(
  ({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("div", { ref, className: cn("flex flex-col gap-1.5", className), ...props })
);
FormField.displayName = "FormField";

// src/field.tsx
var import_react3 = require("react");
var import_class_variance_authority3 = require("class-variance-authority");

// src/separator.tsx
var React16 = __toESM(require("react"), 1);
var SeparatorPrimitive = __toESM(require("@radix-ui/react-separator"), 1);
var import_jsx_runtime21 = require("react/jsx-runtime");
var Separator = React16.forwardRef(({ className, orientation = "horizontal", decorative = true, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(
  SeparatorPrimitive.Root,
  {
    ref,
    decorative,
    orientation,
    className: cn(
      "shrink-0 bg-border",
      orientation === "horizontal" ? "h-px w-full" : "h-full w-px",
      className
    ),
    ...props
  }
));
Separator.displayName = SeparatorPrimitive.Root.displayName;

// src/field.tsx
var import_jsx_runtime22 = require("react/jsx-runtime");
function FieldSet({ className, ...props }) {
  return /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(
    "fieldset",
    {
      "data-slot": "field-set",
      className: cn(
        "flex flex-col gap-6",
        "has-[>[data-slot=checkbox-group]]:gap-3 has-[>[data-slot=radio-group]]:gap-3",
        className
      ),
      ...props
    }
  );
}
function FieldLegend({
  className,
  variant = "legend",
  ...props
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(
    "legend",
    {
      "data-slot": "field-legend",
      "data-variant": variant,
      className: cn(
        "mb-3 font-medium",
        "data-[variant=legend]:text-base",
        "data-[variant=label]:text-sm",
        className
      ),
      ...props
    }
  );
}
function FieldGroup({ className, ...props }) {
  return /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(
    "div",
    {
      "data-slot": "field-group",
      className: cn(
        "group/field-group @container/field-group flex w-full flex-col gap-7 data-[slot=checkbox-group]:gap-3 [&>[data-slot=field-group]]:gap-4",
        className
      ),
      ...props
    }
  );
}
var fieldVariants = (0, import_class_variance_authority3.cva)("group/field flex w-full gap-3 data-[invalid=true]:text-destructive", {
  variants: {
    orientation: {
      vertical: ["flex-col [&>*]:w-full [&>.sr-only]:w-auto"],
      horizontal: [
        "flex-row items-center",
        "[&>[data-slot=field-label]]:flex-auto",
        "has-[>[data-slot=field-content]]:[&>[role=checkbox],[role=radio]]:mt-px has-[>[data-slot=field-content]]:items-start"
      ],
      responsive: [
        "@md/field-group:flex-row @md/field-group:items-center @md/field-group:[&>*]:w-auto flex-col [&>*]:w-full [&>.sr-only]:w-auto",
        "@md/field-group:[&>[data-slot=field-label]]:flex-auto",
        "@md/field-group:has-[>[data-slot=field-content]]:items-start @md/field-group:has-[>[data-slot=field-content]]:[&>[role=checkbox],[role=radio]]:mt-px"
      ]
    }
  },
  defaultVariants: {
    orientation: "vertical"
  }
});
function Field({
  className,
  orientation = "vertical",
  invalid,
  disabled,
  ...props
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(
    "div",
    {
      role: "group",
      "data-slot": "field",
      "data-orientation": orientation,
      "data-invalid": invalid ? true : void 0,
      "data-disabled": disabled ? true : void 0,
      className: cn(fieldVariants({ orientation }), className),
      ...props
    }
  );
}
function FieldContent({ className, ...props }) {
  return /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(
    "div",
    {
      "data-slot": "field-content",
      className: cn("group/field-content flex flex-1 flex-col gap-1.5 leading-snug", className),
      ...props
    }
  );
}
function FieldLabel({ className, ...props }) {
  return /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(
    Label,
    {
      "data-slot": "field-label",
      className: cn(
        "group/field-label peer/field-label flex w-fit gap-2 leading-snug group-data-[disabled=true]/field:opacity-50",
        "has-[>[data-slot=field]]:w-full has-[>[data-slot=field]]:flex-col has-[>[data-slot=field]]:rounded-md has-[>[data-slot=field]]:border has-[>[data-slot=field]]:border-border [&>[data-slot=field]]:p-4",
        "has-data-[state=checked]:border-primary has-data-[state=checked]:bg-primary/5 dark:has-data-[state=checked]:bg-primary/10",
        className
      ),
      ...props
    }
  );
}
function FieldTitle({ className, ...props }) {
  return /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(
    "div",
    {
      "data-slot": "field-label",
      className: cn(
        "flex w-fit items-center gap-2 text-sm font-medium leading-snug group-data-[disabled=true]/field:opacity-50",
        className
      ),
      ...props
    }
  );
}
function FieldDescription({ className, ...props }) {
  return /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(
    "p",
    {
      "data-slot": "field-description",
      className: cn(
        "text-sm font-normal leading-normal text-muted-foreground group-has-[[data-orientation=horizontal]]/field:text-balance",
        "nth-last-2:-mt-1 last:mt-0 [[data-variant=legend]+&]:-mt-1.5",
        "[&>a:hover]:text-primary [&>a]:underline [&>a]:underline-offset-4",
        className
      ),
      ...props
    }
  );
}
function FieldSeparator({
  children,
  className,
  ...props
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)(
    "div",
    {
      "data-slot": "field-separator",
      "data-content": !!children,
      className: cn(
        "relative -my-2 h-5 text-sm group-data-[variant=outline]/field-group:-mb-2",
        className
      ),
      ...props,
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(Separator, { className: "absolute inset-0 top-1/2" }),
        children ? /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(
          "span",
          {
            className: "relative mx-auto block w-fit bg-background px-2 text-muted-foreground",
            "data-slot": "field-separator-content",
            children
          }
        ) : null
      ]
    }
  );
}
function FieldError({
  className,
  children,
  errors,
  ...props
}) {
  const content = (0, import_react3.useMemo)(() => {
    if (children) {
      return children;
    }
    if (!errors) {
      return null;
    }
    if (errors?.length === 1 && errors[0]?.message) {
      return errors[0].message;
    }
    return /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("ul", { className: "ml-4 flex list-disc flex-col gap-1", children: errors.map(
      (error, index) => error?.message && /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("li", { children: error.message }, index)
    ) });
  }, [children, errors]);
  if (!content) {
    return null;
  }
  return /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(
    "div",
    {
      role: "alert",
      "data-slot": "field-error",
      className: cn("text-sm font-normal text-destructive", className),
      ...props,
      children: content
    }
  );
}

// src/input-group.tsx
var import_class_variance_authority4 = require("class-variance-authority");
var import_jsx_runtime23 = require("react/jsx-runtime");
function InputGroup({ className, ...props }) {
  return /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(
    "div",
    {
      "data-slot": "input-group",
      role: "group",
      className: cn(
        "group/input-group relative flex w-full items-stretch rounded-xl border border-border bg-card outline-none transition-[color,box-shadow] dark:bg-card/50",
        elevation.field,
        "min-h-11 h-11 has-[>textarea]:h-auto",
        "has-[>[data-align=inline-start]]:[&>input]:pl-2",
        "has-[>[data-align=inline-end]]:[&>input]:pr-2",
        "has-[>[data-align=block-start]]:h-auto has-[>[data-align=block-start]]:flex-col has-[>[data-align=block-start]]:[&>input]:pb-3",
        "has-[>[data-align=block-end]]:h-auto has-[>[data-align=block-end]]:flex-col has-[>[data-align=block-end]]:[&>input]:pt-3",
        "has-[[data-slot=input-group-control]:focus-visible]:ring-1 has-[[data-slot=input-group-control]:focus-visible]:ring-ring",
        "has-[[data-slot][aria-invalid=true]]:border-destructive has-[[data-slot][aria-invalid=true]]:ring-destructive/20 dark:has-[[data-slot][aria-invalid=true]]:ring-destructive/40",
        className
      ),
      ...props
    }
  );
}
var inputGroupAddonVariants = (0, import_class_variance_authority4.cva)(
  "text-muted-foreground flex h-auto min-h-11 cursor-text select-none items-center justify-center gap-2 px-0 text-[15px] font-medium group-data-[disabled=true]/input-group:opacity-50 [&>kbd]:rounded-[calc(var(--radius)-5px)] [&>svg:not([class*='size-'])]:size-4",
  {
    variants: {
      align: {
        "inline-start": "order-first pl-3.5 has-[>button]:-ml-[0.45rem] has-[>kbd]:-ml-[0.35rem]",
        "inline-end": "order-last pr-3.5 has-[>button]:-mr-[0.4rem] has-[>kbd]:-mr-[0.35rem]",
        "block-start": "order-first w-full justify-start border-b px-3 pt-3 group-has-[>input]/input-group:pt-2.5 [.border-b]:pb-3",
        "block-end": "order-last w-full justify-start border-t px-3 pb-3 group-has-[>input]/input-group:pb-2.5 [.border-t]:pt-3"
      }
    },
    defaultVariants: {
      align: "inline-start"
    }
  }
);
function InputGroupAddon({
  className,
  align = "inline-start",
  ...props
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(
    "div",
    {
      role: "group",
      "data-slot": "input-group-addon",
      "data-align": align,
      className: cn(inputGroupAddonVariants({ align }), className),
      onClick: (e) => {
        if (e.target.closest("button")) {
          return;
        }
        e.currentTarget.parentElement?.querySelector("input")?.focus();
      },
      ...props
    }
  );
}
var inputGroupButtonVariants = (0, import_class_variance_authority4.cva)(
  "inline-flex items-center justify-center gap-2 border border-transparent bg-transparent text-sm font-medium text-foreground shadow-none transition-colors hover:bg-muted",
  {
    variants: {
      size: {
        xs: "h-6 gap-1 rounded-[calc(var(--radius)-5px)] px-2 has-[>svg]:px-2 [&>svg:not([class*='size-'])]:size-3.5",
        sm: "h-8 gap-1.5 rounded-md px-2.5 has-[>svg]:px-2.5",
        "icon-xs": "size-6 rounded-[calc(var(--radius)-5px)] p-0 has-[>svg]:p-0",
        "icon-sm": "size-8 p-0 has-[>svg]:p-0"
      }
    },
    defaultVariants: {
      size: "xs"
    }
  }
);
function InputGroupButton({
  className,
  type = "button",
  size = "xs",
  ...props
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(
    "button",
    {
      type,
      className: cn(inputGroupButtonVariants({ size }), className),
      ...props
    }
  );
}
function InputGroupText({ className, ...props }) {
  return /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(
    "span",
    {
      className: cn(
        "text-muted-foreground flex items-center gap-2 text-sm [&_svg:not([class*='size-'])]:size-4 [&_svg]:pointer-events-none",
        className
      ),
      ...props
    }
  );
}
function InputGroupInput({ className, ...props }) {
  return /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(
    Input,
    {
      "data-slot": "input-group-control",
      className: cn(
        "flex-1 rounded-none border-0 bg-transparent shadow-none focus-visible:ring-0 dark:bg-transparent",
        className
      ),
      ...props
    }
  );
}
function InputGroupTextarea({ className, ...props }) {
  return /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(
    Textarea,
    {
      "data-slot": "input-group-control",
      className: cn(
        "flex-1 resize-none rounded-none border-0 bg-transparent py-3 shadow-none focus-visible:ring-0 dark:bg-transparent",
        className
      ),
      ...props
    }
  );
}

// src/currency-amount-input.tsx
var import_lucide_react10 = require("lucide-react");
var import_jsx_runtime24 = require("react/jsx-runtime");
var CURRENCIES = ["USD", "INR", "EUR", "GBP", "SGD", "AED", "JPY"];
function CurrencyAmountInput({
  currency,
  amount,
  onCurrencyChange,
  onAmountChange,
  placeholder = "0.00",
  disabled = false,
  required = false,
  currencies = CURRENCIES,
  id
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("div", { className: "flex h-12 min-h-12 items-stretch overflow-hidden rounded-xl border border-border bg-card text-[15px] transition-all focus-within:border-muted-foreground/50 focus-within:ring-2 focus-within:ring-ring/20", children: [
    /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("div", { className: "relative flex min-w-[5.25rem] shrink-0 items-center border-r border-border bg-muted/25 px-3", children: [
      /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(
        "select",
        {
          value: currency,
          onChange: (e) => onCurrencyChange(e.target.value),
          disabled,
          "aria-label": "Currency",
          className: cn(
            "h-full min-h-0 w-full min-w-0 cursor-pointer bg-transparent py-2 pl-1 pr-9 text-[15px] font-semibold text-foreground",
            "focus:outline-none disabled:opacity-50",
            "appearance-none [-webkit-appearance:none] [-moz-appearance:none]",
            "[&::-ms-expand]:hidden"
          ),
          children: currencies.map((c) => /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("option", { value: c, children: c }, c))
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(
        import_lucide_react10.ChevronDown,
        {
          className: "pointer-events-none absolute right-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground opacity-80",
          "aria-hidden": true
        }
      )
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(
      "input",
      {
        id,
        type: "number",
        value: amount,
        onChange: (e) => onAmountChange(e.target.value),
        placeholder,
        disabled,
        required,
        min: "0",
        step: "0.01",
        className: "min-h-0 min-w-0 flex-1 bg-transparent px-4 py-3 text-[15px] tabular-nums text-foreground placeholder:text-muted-foreground focus:outline-none disabled:opacity-50"
      }
    )
  ] });
}

// src/card.tsx
var import_class_variance_authority5 = require("class-variance-authority");
var import_jsx_runtime25 = require("react/jsx-runtime");
var cardVariants = (0, import_class_variance_authority5.cva)(
  cn("flex flex-col rounded-xl border border-border bg-card text-card-foreground", elevation.surface),
  {
    variants: {
      size: {
        default: "gap-10 px-10 py-10",
        sm: "gap-6 px-7 py-7"
      }
    },
    defaultVariants: {
      size: "default"
    }
  }
);
function Card({
  className,
  size,
  ...props
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(
    "div",
    {
      "data-slot": "card",
      className: cn(cardVariants({ size }), className),
      ...props
    }
  );
}
function CardHeader({ className, ...props }) {
  return /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(
    "div",
    {
      "data-slot": "card-header",
      className: cn(
        "@container/card-header grid auto-rows-min grid-rows-[auto_auto] items-start gap-4 px-0 has-data-[slot=card-action]:grid-cols-[1fr_auto] [.border-b]:pb-6",
        className
      ),
      ...props
    }
  );
}
function CardTitle({ className, ...props }) {
  return /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(
    "div",
    {
      "data-slot": "card-title",
      className: cn("text-lg font-semibold leading-snug tracking-tight", className),
      ...props
    }
  );
}
function CardDescription({ className, ...props }) {
  return /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(
    "div",
    {
      "data-slot": "card-description",
      className: cn("text-sm leading-relaxed text-muted-foreground", className),
      ...props
    }
  );
}
function CardAction({ className, ...props }) {
  return /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(
    "div",
    {
      "data-slot": "card-action",
      className: cn(
        "col-start-2 row-span-2 row-start-1 self-start justify-self-end",
        className
      ),
      ...props
    }
  );
}
function CardContent({ className, ...props }) {
  return /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("div", { "data-slot": "card-content", className: cn("px-0", className), ...props });
}
function CardFooter({ className, ...props }) {
  return /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(
    "div",
    {
      "data-slot": "card-footer",
      className: cn(
        "flex flex-wrap items-center gap-3 border-t border-border px-0 pt-8 pb-0 sm:gap-4",
        className
      ),
      ...props
    }
  );
}

// src/scroll-area.tsx
var React17 = __toESM(require("react"), 1);
var ScrollAreaPrimitive = __toESM(require("@radix-ui/react-scroll-area"), 1);
var import_jsx_runtime26 = require("react/jsx-runtime");
var ScrollArea = React17.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)(ScrollAreaPrimitive.Root, { ref, className: cn("relative overflow-hidden", className), ...props, children: [
  /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(ScrollAreaPrimitive.Viewport, { className: "h-full w-full rounded-[inherit]", children }),
  /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(ScrollBar, {}),
  /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(ScrollAreaPrimitive.Corner, {})
] }));
ScrollArea.displayName = ScrollAreaPrimitive.Root.displayName;
var ScrollBar = React17.forwardRef(({ className, orientation = "vertical", ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(
  ScrollAreaPrimitive.ScrollAreaScrollbar,
  {
    ref,
    orientation,
    className: cn(
      "flex touch-none select-none transition-colors",
      orientation === "vertical" && "h-full w-2.5 border-l border-l-transparent p-px",
      orientation === "horizontal" && "h-2.5 flex-col border-t border-t-transparent p-px",
      className
    ),
    ...props,
    children: /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(ScrollAreaPrimitive.ScrollAreaThumb, { className: "relative flex-1 rounded-full bg-border hover:bg-muted-foreground/30" })
  }
));
ScrollBar.displayName = ScrollAreaPrimitive.ScrollAreaScrollbar.displayName;

// src/side-nav.tsx
var React18 = __toESM(require("react"), 1);
var import_jsx_runtime27 = require("react/jsx-runtime");
var SideNavContext = React18.createContext({
  isCollapsed: false
});
function useSideNavContext() {
  return React18.useContext(SideNavContext);
}
var SideNav = React18.forwardRef(
  ({
    className,
    width = "expanded",
    isCollapsed: isCollapsedProp,
    onCollapse,
    children,
    ...props
  }, ref) => {
    const collapsed = isCollapsedProp !== void 0 ? isCollapsedProp : width === "collapsed";
    return /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(SideNavContext.Provider, { value: { isCollapsed: collapsed }, children: /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(
      "aside",
      {
        ref,
        "data-slot": "side-nav",
        "data-collapsed": collapsed,
        className: cn(
          "flex flex-col bg-sidebar border-r border-sidebar-border",
          "transition-all duration-pg-normal ease-pg-standard",
          collapsed ? "w-[60px]" : "w-[240px]",
          className
        ),
        ...props,
        children
      }
    ) });
  }
);
SideNav.displayName = "SideNav";
var SideNavHeader = React18.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(
  "div",
  {
    ref,
    "data-slot": "side-nav-header",
    className: cn(
      "px-4 py-4 border-b border-sidebar-border shrink-0",
      className
    ),
    ...props
  }
));
SideNavHeader.displayName = "SideNavHeader";
var SideNavSection = React18.forwardRef(
  ({ className, label, children, ...props }, ref) => {
    const { isCollapsed } = useSideNavContext();
    return /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)(
      "div",
      {
        ref,
        "data-slot": "side-nav-section",
        className: cn("px-3 py-2", className),
        ...props,
        children: [
          label && !isCollapsed && /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("p", { className: "mb-1 px-3 text-xs font-medium text-muted-foreground uppercase tracking-wider select-none", children: label }),
          children
        ]
      }
    );
  }
);
SideNavSection.displayName = "SideNavSection";
var SideNavItem = React18.forwardRef(
  ({
    className,
    icon,
    label,
    isActive = false,
    href,
    onClick,
    badge,
    _collapsed,
    children,
    ...props
  }, ref) => {
    const { isCollapsed } = useSideNavContext();
    const collapsed = _collapsed !== void 0 ? _collapsed : isCollapsed;
    const baseClassName = cn(
      "flex items-center gap-3 px-3 py-2 rounded-lg text-sm cursor-pointer",
      "transition-colors duration-pg-fast ease-pg-standard",
      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/35",
      "disabled:cursor-not-allowed disabled:opacity-50",
      isActive ? "bg-primary/10 text-primary font-medium" : "text-sidebar-foreground hover:bg-muted/50",
      collapsed && "justify-center px-0",
      className
    );
    const content = /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)(import_jsx_runtime27.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("span", { className: "size-4 shrink-0 flex items-center justify-center", children: icon }),
      !collapsed && /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)(import_jsx_runtime27.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("span", { className: "flex-1 truncate", children: label }),
        badge && /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("span", { className: "shrink-0", children: badge })
      ] })
    ] });
    if (href) {
      return /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(
        "a",
        {
          ref,
          href,
          title: collapsed ? label : void 0,
          "aria-current": isActive ? "page" : void 0,
          className: baseClassName,
          onClick,
          ...props,
          children: content
        }
      );
    }
    return /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(
      "a",
      {
        ref,
        role: "button",
        tabIndex: 0,
        title: collapsed ? label : void 0,
        "aria-current": isActive ? "page" : void 0,
        className: baseClassName,
        onClick,
        onKeyDown: (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onClick?.(e);
          }
        },
        ...props,
        children: content
      }
    );
  }
);
SideNavItem.displayName = "SideNavItem";
var SideNavFooter = React18.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(
  "div",
  {
    ref,
    "data-slot": "side-nav-footer",
    className: cn(
      "mt-auto border-t border-sidebar-border px-3 py-3 shrink-0",
      className
    ),
    ...props
  }
));
SideNavFooter.displayName = "SideNavFooter";

// src/breadcrumb.tsx
var React19 = __toESM(require("react"), 1);
var import_lucide_react11 = require("lucide-react");
var import_jsx_runtime28 = require("react/jsx-runtime");
var Breadcrumb = React19.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(
  "nav",
  {
    ref,
    "aria-label": "breadcrumb",
    className: cn("", className),
    ...props
  }
));
Breadcrumb.displayName = "Breadcrumb";
var BreadcrumbList = React19.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(
  "ol",
  {
    ref,
    className: cn(
      "flex flex-wrap items-center gap-1.5 break-words text-sm text-muted-foreground sm:gap-2",
      className
    ),
    ...props
  }
));
BreadcrumbList.displayName = "BreadcrumbList";
var BreadcrumbItem = React19.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(
  "li",
  {
    ref,
    className: cn("inline-flex items-center gap-1.5", className),
    ...props
  }
));
BreadcrumbItem.displayName = "BreadcrumbItem";
var BreadcrumbLink = React19.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(
  "a",
  {
    ref,
    className: cn(
      "text-sm text-muted-foreground transition-colors duration-pg-fast ease-pg-standard hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/35 rounded-sm",
      className
    ),
    ...props
  }
));
BreadcrumbLink.displayName = "BreadcrumbLink";
var BreadcrumbPage = React19.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(
  "span",
  {
    ref,
    role: "link",
    "aria-current": "page",
    "aria-disabled": "true",
    className: cn("text-sm font-medium text-foreground", className),
    ...props
  }
));
BreadcrumbPage.displayName = "BreadcrumbPage";
var BreadcrumbSeparator = ({
  children,
  className,
  ...props
}) => /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(
  "li",
  {
    role: "presentation",
    "aria-hidden": "true",
    className: cn("[&>svg]:size-3.5", className),
    ...props,
    children: children ?? /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(import_lucide_react11.ChevronRight, { className: "text-muted-foreground" })
  }
);
BreadcrumbSeparator.displayName = "BreadcrumbSeparator";
var BreadcrumbEllipsis = ({
  className,
  ...props
}) => /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)(
  "span",
  {
    role: "presentation",
    "aria-hidden": "true",
    className: cn("flex size-9 items-center justify-center", className),
    ...props,
    children: [
      /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(import_lucide_react11.MoreHorizontal, { className: "size-4 text-muted-foreground" }),
      /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("span", { className: "sr-only", children: "More" })
    ]
  }
);
BreadcrumbEllipsis.displayName = "BreadcrumbEllipsis";

// src/pagination.tsx
var import_react4 = require("react");
var import_lucide_react12 = require("lucide-react");
var import_jsx_runtime29 = require("react/jsx-runtime");
var Pagination = (0, import_react4.forwardRef)(
  ({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(
    "nav",
    {
      ref,
      role: "navigation",
      "aria-label": "pagination",
      className: cn("mx-auto flex w-full justify-center", className),
      ...props
    }
  )
);
Pagination.displayName = "Pagination";
var PaginationContent = (0, import_react4.forwardRef)(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(
  "ul",
  {
    ref,
    className: cn("flex flex-row items-center gap-1", className),
    ...props
  }
));
PaginationContent.displayName = "PaginationContent";
var PaginationItem = (0, import_react4.forwardRef)(
  ({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("li", { ref, className: cn("list-none", className), ...props })
);
PaginationItem.displayName = "PaginationItem";
var PaginationLink = (0, import_react4.forwardRef)(
  ({ className, isActive = false, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(
    "a",
    {
      ref,
      "aria-current": isActive ? "page" : void 0,
      className: cn(
        // base
        "h-9 w-9 inline-flex items-center justify-center rounded-lg text-sm font-medium border",
        "transition-colors duration-pg-fast ease-pg-standard",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/35",
        "cursor-pointer select-none",
        // active
        isActive ? `bg-primary text-primary-foreground border-primary ${elevation.control}` : "text-muted-foreground border-border hover:bg-muted hover:text-foreground",
        className
      ),
      ...props
    }
  )
);
PaginationLink.displayName = "PaginationLink";
var PaginationPrevious = (0, import_react4.forwardRef)(({ className, disabled, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)(
  "a",
  {
    ref,
    "aria-label": "Go to previous page",
    "aria-disabled": disabled,
    className: cn(
      "h-9 px-3 inline-flex items-center justify-center gap-1.5 rounded-lg text-sm font-medium border border-border",
      "transition-colors duration-pg-fast ease-pg-standard",
      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/35",
      "cursor-pointer select-none",
      disabled ? "cursor-not-allowed opacity-50 pointer-events-none text-muted-foreground border-border" : "text-muted-foreground hover:bg-muted hover:text-foreground",
      className
    ),
    ...props,
    children: [
      /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(import_lucide_react12.ChevronLeft, { className: "size-4" }),
      /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("span", { children: "Previous" })
    ]
  }
));
PaginationPrevious.displayName = "PaginationPrevious";
var PaginationNext = (0, import_react4.forwardRef)(({ className, disabled, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)(
  "a",
  {
    ref,
    "aria-label": "Go to next page",
    "aria-disabled": disabled,
    className: cn(
      "h-9 px-3 inline-flex items-center justify-center gap-1.5 rounded-lg text-sm font-medium border border-border",
      "transition-colors duration-pg-fast ease-pg-standard",
      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/35",
      "cursor-pointer select-none",
      disabled ? "cursor-not-allowed opacity-50 pointer-events-none text-muted-foreground border-border" : "text-muted-foreground hover:bg-muted hover:text-foreground",
      className
    ),
    ...props,
    children: [
      /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("span", { children: "Next" }),
      /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(import_lucide_react12.ChevronRight, { className: "size-4" })
    ]
  }
));
PaginationNext.displayName = "PaginationNext";
var PaginationEllipsis = (0, import_react4.forwardRef)(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)(
  "span",
  {
    ref,
    "aria-hidden": true,
    className: cn(
      "h-9 w-9 inline-flex items-center justify-center text-muted-foreground",
      className
    ),
    ...props,
    children: [
      /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(import_lucide_react12.MoreHorizontal, { className: "size-4" }),
      /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("span", { className: "sr-only", children: "More pages" })
    ]
  }
));
PaginationEllipsis.displayName = "PaginationEllipsis";

// src/link.tsx
var React22 = __toESM(require("react"), 1);

// ../../node_modules/@radix-ui/react-slot/dist/index.mjs
var React21 = __toESM(require("react"), 1);

// ../../node_modules/@radix-ui/react-compose-refs/dist/index.mjs
var React20 = __toESM(require("react"), 1);
function setRef(ref, value) {
  if (typeof ref === "function") {
    return ref(value);
  } else if (ref !== null && ref !== void 0) {
    ref.current = value;
  }
}
function composeRefs(...refs) {
  return (node) => {
    let hasCleanup = false;
    const cleanups = refs.map((ref) => {
      const cleanup = setRef(ref, node);
      if (!hasCleanup && typeof cleanup == "function") {
        hasCleanup = true;
      }
      return cleanup;
    });
    if (hasCleanup) {
      return () => {
        for (let i = 0; i < cleanups.length; i++) {
          const cleanup = cleanups[i];
          if (typeof cleanup == "function") {
            cleanup();
          } else {
            setRef(refs[i], null);
          }
        }
      };
    }
  };
}
function useComposedRefs(...refs) {
  return React20.useCallback(composeRefs(...refs), refs);
}

// ../../node_modules/@radix-ui/react-slot/dist/index.mjs
// @__NO_SIDE_EFFECTS__
function createSlot(ownerName) {
  const Slot2 = React21.forwardRef((props, forwardedRef) => {
    let { children, ...slotProps } = props;
    let slottableElement = null;
    let hasSlottable = false;
    const newChildren = [];
    if (isLazyComponent(children) && typeof use === "function") {
      children = use(children._payload);
    }
    React21.Children.forEach(children, (maybeSlottable) => {
      if (isSlottable(maybeSlottable)) {
        hasSlottable = true;
        const slottable = maybeSlottable;
        let child = "child" in slottable.props ? slottable.props.child : slottable.props.children;
        if (isLazyComponent(child) && typeof use === "function") {
          child = use(child._payload);
        }
        slottableElement = getSlottableElementFromSlottable(slottable, child);
        newChildren.push(slottableElement?.props?.children);
      } else {
        newChildren.push(maybeSlottable);
      }
    });
    if (slottableElement) {
      slottableElement = React21.cloneElement(slottableElement, void 0, newChildren);
    } else if (
      // A `Slottable` was found but it didn't resolve to a single element (e.g.
      // it wrapped multiple elements, text, or a render-prop `child` that
      // wasn't an element). Don't fall back to treating the `Slottable` wrapper
      // itself as the slot target — throw a descriptive error below instead.
      !hasSlottable && React21.Children.count(children) === 1 && React21.isValidElement(children)
    ) {
      slottableElement = children;
    }
    const slottableElementRef = slottableElement ? getElementRef(slottableElement) : void 0;
    const composedRef = useComposedRefs(forwardedRef, slottableElementRef);
    if (!slottableElement) {
      if (children || children === 0) {
        throw new Error(
          hasSlottable ? createSlottableError(ownerName) : createSlotError(ownerName)
        );
      }
      return children;
    }
    const mergedProps = mergeProps(slotProps, slottableElement.props ?? {});
    if (slottableElement.type !== React21.Fragment) {
      mergedProps.ref = forwardedRef ? composedRef : slottableElementRef;
    }
    return React21.cloneElement(slottableElement, mergedProps);
  });
  Slot2.displayName = `${ownerName}.Slot`;
  return Slot2;
}
var Slot = /* @__PURE__ */ createSlot("Slot");
var SLOTTABLE_IDENTIFIER = /* @__PURE__ */ Symbol.for("radix.slottable");
var getSlottableElementFromSlottable = (slottable, child) => {
  if ("child" in slottable.props) {
    const child2 = slottable.props.child;
    if (!React21.isValidElement(child2)) return null;
    return React21.cloneElement(child2, void 0, slottable.props.children(child2.props.children));
  }
  return React21.isValidElement(child) ? child : null;
};
function mergeProps(slotProps, childProps) {
  const overrideProps = { ...childProps };
  for (const propName in childProps) {
    const slotPropValue = slotProps[propName];
    const childPropValue = childProps[propName];
    const isHandler = /^on[A-Z]/.test(propName);
    if (isHandler) {
      if (slotPropValue && childPropValue) {
        overrideProps[propName] = (...args) => {
          const result = childPropValue(...args);
          slotPropValue(...args);
          return result;
        };
      } else if (slotPropValue) {
        overrideProps[propName] = slotPropValue;
      }
    } else if (propName === "style") {
      overrideProps[propName] = { ...slotPropValue, ...childPropValue };
    } else if (propName === "className") {
      overrideProps[propName] = [slotPropValue, childPropValue].filter(Boolean).join(" ");
    }
  }
  return { ...slotProps, ...overrideProps };
}
function getElementRef(element) {
  let getter = Object.getOwnPropertyDescriptor(element.props, "ref")?.get;
  let mayWarn = getter && "isReactWarning" in getter && getter.isReactWarning;
  if (mayWarn) {
    return element.ref;
  }
  getter = Object.getOwnPropertyDescriptor(element, "ref")?.get;
  mayWarn = getter && "isReactWarning" in getter && getter.isReactWarning;
  if (mayWarn) {
    return element.props.ref;
  }
  return element.props.ref || element.ref;
}
function isSlottable(child) {
  return React21.isValidElement(child) && typeof child.type === "function" && "__radixId" in child.type && child.type.__radixId === SLOTTABLE_IDENTIFIER;
}
var REACT_LAZY_TYPE = /* @__PURE__ */ Symbol.for("react.lazy");
function isLazyComponent(element) {
  return element != null && typeof element === "object" && "$$typeof" in element && element.$$typeof === REACT_LAZY_TYPE && "_payload" in element && isPromiseLike(element._payload);
}
function isPromiseLike(value) {
  return typeof value === "object" && value !== null && "then" in value;
}
var createSlotError = (ownerName) => {
  return `${ownerName} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`;
};
var createSlottableError = (ownerName) => {
  return `${ownerName} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`;
};
var use = React21[" use ".trim().toString()];

// src/link.tsx
var import_class_variance_authority6 = require("class-variance-authority");
var import_jsx_runtime30 = require("react/jsx-runtime");
var linkVariants = (0, import_class_variance_authority6.cva)(
  [
    "inline-flex items-center gap-1 transition-colors duration-pg-fast ease-pg-standard",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/35 rounded-sm",
    "aria-disabled:cursor-not-allowed aria-disabled:opacity-50 aria-disabled:pointer-events-none"
  ],
  {
    variants: {
      variant: {
        default: "text-primary underline-offset-4 hover:underline",
        subtle: "text-muted-foreground hover:text-foreground",
        nav: "text-foreground hover:text-primary"
      },
      size: {
        sm: "text-xs",
        md: "text-sm",
        lg: "text-base"
      }
    },
    defaultVariants: {
      variant: "default",
      size: "md"
    }
  }
);
var Link = React22.forwardRef(
  ({
    className,
    variant,
    size,
    asChild = false,
    href,
    target,
    rel,
    children,
    ...props
  }, ref) => {
    const Comp = asChild ? Slot : "a";
    const isExternal = typeof href === "string" && href.startsWith("http");
    const externalProps = isExternal ? {
      target: target ?? "_blank",
      rel: rel ?? "noreferrer"
    } : { target, rel };
    return /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(
      Comp,
      {
        ref,
        href,
        className: cn(linkVariants({ variant, size }), className),
        ...externalProps,
        ...props,
        children
      }
    );
  }
);
Link.displayName = "Link";

// src/badge.tsx
var import_react5 = require("react");
var import_jsx_runtime31 = require("react/jsx-runtime");
var variantClasses2 = {
  default: "bg-primary/10 text-primary border border-primary/20",
  secondary: "bg-muted text-muted-foreground border border-border",
  success: "bg-green-500/10 text-green-700 border border-green-500/20 dark:text-green-400",
  warning: "bg-amber-500/10 text-amber-700 border border-amber-500/20 dark:text-amber-400",
  error: "bg-red-500/10 text-red-700 border border-red-500/20 dark:text-red-400",
  outline: "bg-transparent text-foreground border border-border"
};
var sizeClasses2 = {
  sm: "text-[10px] px-1.5 py-0.5 gap-1",
  md: "text-xs px-2 py-0.5 gap-1",
  lg: "text-sm px-2.5 py-1 gap-1.5"
};
var dotColorClasses = {
  default: "bg-primary",
  secondary: "bg-muted-foreground",
  success: "bg-green-500",
  warning: "bg-amber-500",
  error: "bg-red-500",
  outline: "bg-foreground"
};
var dotSizeClasses = {
  sm: "size-1.5",
  md: "size-1.5",
  lg: "size-2"
};
var Badge = (0, import_react5.forwardRef)(
  ({
    variant = "default",
    size = "md",
    square = false,
    dot = false,
    leftIcon,
    rightIcon,
    children,
    className,
    ...props
  }, ref) => {
    return /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)(
      "span",
      {
        ref,
        className: cn(
          "inline-flex items-center font-medium whitespace-nowrap transition-colors duration-pg-fast ease-pg-standard",
          square ? "rounded-md" : "rounded-full",
          variantClasses2[variant],
          sizeClasses2[size],
          className
        ),
        ...props,
        children: [
          dot && /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(
            "span",
            {
              className: cn(
                "rounded-full flex-shrink-0",
                dotSizeClasses[size],
                dotColorClasses[variant]
              )
            }
          ),
          !dot && leftIcon && /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("span", { className: "inline-flex items-center flex-shrink-0", children: leftIcon }),
          children,
          rightIcon && /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("span", { className: "inline-flex items-center flex-shrink-0", children: rightIcon })
        ]
      }
    );
  }
);
Badge.displayName = "Badge";

// src/lozenge.tsx
var import_react6 = require("react");
var import_jsx_runtime32 = require("react/jsx-runtime");
var variantClasses3 = {
  default: "bg-muted text-muted-foreground",
  inprogress: "bg-blue-500/15 text-blue-700 dark:text-blue-300",
  success: "bg-green-500/15 text-green-700 dark:text-green-300",
  moved: "bg-purple-500/15 text-purple-700 dark:text-purple-300",
  new: "bg-teal-500/15 text-teal-700 dark:text-teal-300",
  removed: "bg-red-500/15 text-red-700 dark:text-red-300"
};
var Lozenge = (0, import_react6.forwardRef)(
  ({
    variant = "default",
    isBold = false,
    maxWidth,
    children,
    className,
    style,
    ...props
  }, ref) => {
    return /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(
      "span",
      {
        ref,
        className: cn(
          "inline-flex items-center rounded-sm px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide whitespace-nowrap transition-colors duration-pg-fast ease-pg-standard",
          variantClasses3[variant],
          isBold && "ring-1 ring-current/30",
          className
        ),
        style: maxWidth !== void 0 ? { maxWidth, overflow: "hidden", textOverflow: "ellipsis", ...style } : style,
        ...props,
        children: /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(
          "span",
          {
            className: cn(
              maxWidth !== void 0 ? "truncate" : void 0
            ),
            children
          }
        )
      }
    );
  }
);
Lozenge.displayName = "Lozenge";

// src/tag.tsx
var React23 = __toESM(require("react"), 1);
var import_lucide_react13 = require("lucide-react");
var import_jsx_runtime33 = require("react/jsx-runtime");
var colorClasses = {
  neutral: "bg-card border-border text-foreground",
  blue: "bg-blue-500/10 border-blue-500/20 text-blue-700 dark:text-blue-300",
  green: "bg-green-500/10 border-green-500/20 text-green-700 dark:text-green-300",
  amber: "bg-amber-500/10 border-amber-500/20 text-amber-700 dark:text-amber-300",
  red: "bg-red-500/10 border-red-500/20 text-red-700 dark:text-red-300",
  purple: "bg-purple-500/10 border-purple-500/20 text-purple-700 dark:text-purple-300"
};
var Tag = React23.forwardRef(
  ({ className, colorScheme = "neutral", onRemove, disabled, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime33.jsxs)(
    "span",
    {
      ref,
      className: cn("inline-flex items-center gap-1 rounded-md border px-2 py-1 text-xs font-medium transition-colors", colorClasses[colorScheme], disabled && "opacity-50 cursor-not-allowed", className),
      ...props,
      children: [
        children,
        onRemove && !disabled && /* @__PURE__ */ (0, import_jsx_runtime33.jsx)(
          "button",
          {
            type: "button",
            onClick: (e) => {
              e.stopPropagation();
              onRemove();
            },
            className: "ml-0.5 rounded-sm opacity-60 hover:opacity-100 transition-opacity focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring",
            "aria-label": "Remove",
            children: /* @__PURE__ */ (0, import_jsx_runtime33.jsx)(import_lucide_react13.X, { className: "size-3" })
          }
        )
      ]
    }
  )
);
Tag.displayName = "Tag";
var TagGroup = React23.forwardRef(
  ({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime33.jsx)("div", { ref, className: cn("flex flex-wrap gap-1.5", className), ...props })
);
TagGroup.displayName = "TagGroup";

// src/status-badge.tsx
var React24 = __toESM(require("react"), 1);
var import_lucide_react14 = require("lucide-react");
var import_jsx_runtime34 = require("react/jsx-runtime");
var VARIANT_CLASS = {
  success: "bg-emerald-500/10 text-emerald-800 border-emerald-600/10 dark:bg-emerald-500/35 dark:text-emerald-50 dark:border-emerald-400/70",
  info: "bg-blue-500/10 text-blue-800 border-blue-600/10 dark:bg-sky-500/30 dark:text-sky-50 dark:border-sky-400/65",
  warning: "bg-amber-500/10 text-amber-900 border-amber-600/10 dark:bg-amber-500/35 dark:text-amber-50 dark:border-amber-400/70",
  refund: "bg-yellow-500/10 text-yellow-900 border-yellow-600/10 dark:bg-violet-500/30 dark:text-violet-100 dark:border-violet-400/60",
  danger: "bg-red-500/10 text-red-800 border-red-600/10 dark:bg-red-500/35 dark:text-red-50 dark:border-red-400/70",
  orange: "bg-orange-500/10 text-orange-900 border-orange-600/10 dark:bg-orange-500/35 dark:text-orange-50 dark:border-orange-400/65",
  muted: "bg-muted text-muted-foreground border-border/40 dark:bg-zinc-800/90 dark:text-zinc-200 dark:border-zinc-500/45"
};
var StatusBadge = React24.forwardRef(
  ({ variant, label, trailIcon, size = "md", className }, ref) => {
    const iSize = size === "sm" ? 11 : 12;
    const iProps = {
      width: iSize,
      height: iSize,
      strokeWidth: 2.5,
      style: { flexShrink: 0 }
    };
    const icon = trailIcon === "check" ? /* @__PURE__ */ (0, import_jsx_runtime34.jsx)(import_lucide_react14.Check, { ...iProps }) : trailIcon === "x" ? /* @__PURE__ */ (0, import_jsx_runtime34.jsx)(import_lucide_react14.X, { ...iProps, strokeWidth: 3 }) : trailIcon === "refresh" ? /* @__PURE__ */ (0, import_jsx_runtime34.jsx)(import_lucide_react14.RefreshCw, { ...{ ...iProps, strokeWidth: 2 } }) : trailIcon === "clock" ? /* @__PURE__ */ (0, import_jsx_runtime34.jsx)(import_lucide_react14.Clock, { ...iProps, strokeWidth: 2 }) : trailIcon === "alert" ? /* @__PURE__ */ (0, import_jsx_runtime34.jsx)(import_lucide_react14.AlertCircle, { ...iProps, strokeWidth: 2 }) : trailIcon === "arrow-right" ? /* @__PURE__ */ (0, import_jsx_runtime34.jsx)(import_lucide_react14.ArrowRight, { ...iProps, strokeWidth: 2.5 }) : trailIcon === "info" ? /* @__PURE__ */ (0, import_jsx_runtime34.jsx)(import_lucide_react14.Info, { ...iProps, strokeWidth: 2.5 }) : null;
    return /* @__PURE__ */ (0, import_jsx_runtime34.jsxs)(
      "span",
      {
        ref,
        className: cn(
          "inline-flex items-center gap-1.5 font-medium border whitespace-nowrap rounded-md",
          VARIANT_CLASS[variant],
          size === "sm" ? "text-[11px] px-2 py-[2px]" : "text-[13px] px-3 py-[5px]",
          className
        ),
        children: [
          label,
          icon
        ]
      }
    );
  }
);
StatusBadge.displayName = "StatusBadge";

// src/blanket.tsx
var React25 = __toESM(require("react"), 1);
var import_jsx_runtime35 = require("react/jsx-runtime");
var Blanket = React25.forwardRef(
  ({
    open = true,
    isTinted = true,
    isTransparent = false,
    onClick,
    shouldAllowClickThrough = false,
    className,
    ...props
  }, ref) => {
    return /* @__PURE__ */ (0, import_jsx_runtime35.jsx)(
      "div",
      {
        ref,
        "data-open": open,
        "aria-hidden": "true",
        onClick,
        className: cn(
          "fixed inset-0 z-40",
          // Animate in/out
          "data-[open=true]:animate-in data-[open=false]:animate-out",
          "data-[open=true]:fade-in-0 data-[open=false]:fade-out-0",
          "transition-colors duration-pg-fast ease-pg-standard",
          // Visibility
          !open && "pointer-events-none",
          // Background
          !isTransparent && isTinted && "bg-black/50 backdrop-blur-sm",
          isTransparent && "bg-transparent",
          // Click-through
          shouldAllowClickThrough && "pointer-events-none",
          className
        ),
        ...props
      }
    );
  }
);
Blanket.displayName = "Blanket";

// src/spotlight.tsx
var React26 = __toESM(require("react"), 1);
var import_lucide_react15 = require("lucide-react");
var import_jsx_runtime36 = require("react/jsx-runtime");
var SpotlightCard = React26.forwardRef(
  ({ title, body, image, currentStep, totalSteps, onNext, onBack, onDismiss, nextLabel, className }, ref) => {
    const isLast = currentStep !== void 0 && totalSteps !== void 0 && currentStep >= totalSteps - 1;
    return /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)("div", { ref, className: cn("bg-card border border-border rounded-xl p-5 w-72", elevation.surface, className), children: [
      onDismiss && /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(
        "button",
        {
          onClick: onDismiss,
          className: "absolute top-3 right-3 rounded-md p-1 text-muted-foreground hover:text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/35",
          "aria-label": "Dismiss",
          children: /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(import_lucide_react15.X, { className: "size-4" })
        }
      ),
      image && /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("div", { className: "mb-4", children: image }),
      /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("h3", { className: "font-semibold text-base text-foreground pr-6", children: title }),
      /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("p", { className: "mt-1 text-sm text-muted-foreground leading-relaxed", children: body }),
      /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)("div", { className: "flex items-center justify-between mt-4", children: [
        /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("div", { className: "flex items-center gap-2", children: totalSteps && totalSteps > 1 && /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)(import_jsx_runtime36.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)("span", { className: "text-xs text-muted-foreground", children: [
            (currentStep ?? 0) + 1,
            " of ",
            totalSteps
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("div", { className: "flex gap-1", children: Array.from({ length: totalSteps }).map((_, i) => /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(
            "span",
            {
              className: cn(
                "rounded-full transition-all duration-pg-fast",
                i === (currentStep ?? 0) ? "w-4 h-1.5 bg-primary" : "w-1.5 h-1.5 bg-muted-foreground/30"
              )
            },
            i
          )) })
        ] }) }),
        /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)("div", { className: "flex gap-2", children: [
          onBack && (currentStep ?? 0) > 0 && /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)(
            "button",
            {
              onClick: onBack,
              className: "inline-flex items-center gap-1 h-8 px-3 rounded-lg text-xs font-medium text-muted-foreground hover:bg-muted transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/35",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(import_lucide_react15.ChevronLeft, { className: "size-3" }),
                " Back"
              ]
            }
          ),
          onNext && /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(
            "button",
            {
              onClick: onNext,
              className: "inline-flex items-center gap-1 h-8 px-3 rounded-lg text-xs font-medium bg-primary text-primary-foreground hover:bg-[var(--primary-hover)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/35",
              children: isLast ? /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)(import_jsx_runtime36.Fragment, { children: [
                /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(import_lucide_react15.Check, { className: "size-3" }),
                " ",
                nextLabel ?? "Done"
              ] }) : /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)(import_jsx_runtime36.Fragment, { children: [
                nextLabel ?? "Next",
                " ",
                /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(import_lucide_react15.ChevronRight, { className: "size-3" })
              ] })
            }
          )
        ] })
      ] })
    ] });
  }
);
SpotlightCard.displayName = "SpotlightCard";
var Spotlight = ({ isOpen, onClose, children, className }) => {
  if (!isOpen) return null;
  return /* @__PURE__ */ (0, import_jsx_runtime36.jsxs)("div", { className: "fixed inset-0 z-50", children: [
    /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("div", { className: "absolute inset-0 bg-black/50 backdrop-blur-sm", onClick: onClose }),
    /* @__PURE__ */ (0, import_jsx_runtime36.jsx)("div", { className: cn("relative z-10 flex items-center justify-center min-h-full p-4", className), children })
  ] });
};
Spotlight.displayName = "Spotlight";
function useSpotlight(steps, initialStep = 0) {
  const [isOpen, setIsOpen] = React26.useState(false);
  const [currentStep, setCurrentStep] = React26.useState(initialStep);
  return {
    isOpen,
    currentStep,
    open: () => {
      setCurrentStep(initialStep);
      setIsOpen(true);
    },
    close: () => setIsOpen(false),
    goNext: () => {
      if (currentStep >= steps.length - 1) setIsOpen(false);
      else setCurrentStep((s) => s + 1);
    },
    goBack: () => setCurrentStep((s) => Math.max(0, s - 1)),
    goTo: (step2) => setCurrentStep(Math.max(0, Math.min(step2, steps.length - 1)))
  };
}

// src/dialog.tsx
var DialogPrimitive = __toESM(require("@radix-ui/react-dialog"), 1);
var import_lucide_react16 = require("lucide-react");
var import_jsx_runtime37 = require("react/jsx-runtime");
var Dialog = DialogPrimitive.Root;
var DialogTrigger = DialogPrimitive.Trigger;
var DialogPortal = DialogPrimitive.Portal;
var DialogClose = DialogPrimitive.Close;
function DialogOverlay({ className, ...props }) {
  return /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(
    DialogPrimitive.Overlay,
    {
      className: cn(
        "fixed inset-0 z-[100] min-h-[100dvh] w-full bg-black/50 backdrop-blur-[2px]",
        "data-[state=open]:opacity-100 data-[state=closed]:opacity-0 transition-opacity duration-200",
        className
      ),
      ...props
    }
  );
}
function DialogContent({
  className,
  children,
  showClose = true,
  overlayClassName,
  ...props
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime37.jsxs)(DialogPortal, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(DialogOverlay, { className: overlayClassName }),
    /* @__PURE__ */ (0, import_jsx_runtime37.jsxs)(
      DialogPrimitive.Content,
      {
        className: cn(
          "fixed left-1/2 top-1/2 z-[101] w-[calc(100%-1.5rem)] max-w-[min(100%,26rem)] -translate-x-1/2 -translate-y-1/2",
          // Default padding reserves space for the close button.
          // Pass p-0 in className to opt out (manage padding per section).
          "rounded-2xl border border-border bg-card p-6 pt-10 text-card-foreground outline-none",
          elevation.modal,
          "max-h-[min(90vh,720px)] overflow-y-auto",
          "data-[state=open]:opacity-100 data-[state=closed]:opacity-0 data-[state=open]:scale-100 data-[state=closed]:scale-[0.98]",
          "transition-[opacity,transform] duration-200 ease-out",
          className
        ),
        ...props,
        children: [
          children,
          showClose && /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(
            DialogPrimitive.Close,
            {
              className: "absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground transition-colors",
              "aria-label": "Close",
              children: /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(import_lucide_react16.X, { className: "h-4 w-4" })
            }
          )
        ]
      }
    )
  ] });
}
function DialogTitle({ className, ...props }) {
  return /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(
    DialogPrimitive.Title,
    {
      className: cn("text-lg font-semibold text-foreground tracking-tight pr-10", className),
      ...props
    }
  );
}
function DialogDescription({ className, ...props }) {
  return /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(DialogPrimitive.Description, { className: cn("text-[13px] text-muted-foreground mt-1", className), ...props });
}

// src/drawer.tsx
var React27 = __toESM(require("react"), 1);
var DialogPrimitive2 = __toESM(require("@radix-ui/react-dialog"), 1);
var import_lucide_react17 = require("lucide-react");
var import_jsx_runtime38 = require("react/jsx-runtime");
var DrawerContext = React27.createContext({ side: "right" });
var Drawer = ({ side = "right", children, ...props }) => /* @__PURE__ */ (0, import_jsx_runtime38.jsx)(DrawerContext.Provider, { value: { side }, children: /* @__PURE__ */ (0, import_jsx_runtime38.jsx)(DialogPrimitive2.Root, { ...props, children }) });
Drawer.displayName = "Drawer";
var DrawerTrigger = DialogPrimitive2.Trigger;
var DrawerClose = DialogPrimitive2.Close;
var DrawerOverlay = React27.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime38.jsx)(
  DialogPrimitive2.Overlay,
  {
    ref,
    className: cn("fixed inset-0 z-50 bg-black/50 backdrop-blur-sm data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0", className),
    ...props
  }
));
DrawerOverlay.displayName = "DrawerOverlay";
var sideClasses = {
  right: "inset-y-0 right-0 h-full w-80 sm:w-96 border-l data-[state=open]:slide-in-from-right data-[state=closed]:slide-out-to-right",
  left: "inset-y-0 left-0 h-full w-80 sm:w-96 border-r data-[state=open]:slide-in-from-left data-[state=closed]:slide-out-to-left",
  top: "inset-x-0 top-0 w-full border-b rounded-b-2xl data-[state=open]:slide-in-from-top data-[state=closed]:slide-out-to-top",
  bottom: "inset-x-0 bottom-0 w-full border-t rounded-t-2xl max-h-[85vh] data-[state=open]:slide-in-from-bottom data-[state=closed]:slide-out-to-bottom"
};
var DrawerContent = React27.forwardRef(({ className, children, onOpenAutoFocus, ...props }, ref) => {
  const { side } = React27.useContext(DrawerContext);
  return /* @__PURE__ */ (0, import_jsx_runtime38.jsxs)(DialogPrimitive2.Portal, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime38.jsx)(DrawerOverlay, {}),
    /* @__PURE__ */ (0, import_jsx_runtime38.jsxs)(
      DialogPrimitive2.Content,
      {
        ref,
        className: cn(elevation.drawer, "fixed z-50 flex flex-col bg-card border-border transition-all duration-pg-normal ease-pg-standard data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:duration-200", sideClasses[side], "outline-none", className),
        onOpenAutoFocus: (event) => {
          onOpenAutoFocus?.(event);
          if (event.defaultPrevented) return;
          event.preventDefault();
          event.currentTarget.focus();
        },
        ...props,
        children: [
          children,
          /* @__PURE__ */ (0, import_jsx_runtime38.jsxs)(DialogPrimitive2.Close, { className: "absolute right-4 top-4 rounded-md p-1 text-muted-foreground opacity-70 hover:opacity-100 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/35", children: [
            /* @__PURE__ */ (0, import_jsx_runtime38.jsx)(import_lucide_react17.X, { className: "size-4" }),
            /* @__PURE__ */ (0, import_jsx_runtime38.jsx)("span", { className: "sr-only", children: "Close" })
          ] })
        ]
      }
    )
  ] });
});
DrawerContent.displayName = "DrawerContent";
var DrawerHeader = React27.forwardRef(
  ({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime38.jsx)("div", { ref, className: cn("px-6 pt-6 pb-4 border-b border-border", className), ...props })
);
DrawerHeader.displayName = "DrawerHeader";
var DrawerFooter = React27.forwardRef(
  ({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime38.jsx)("div", { ref, className: cn("px-6 py-4 border-t border-border flex gap-2 justify-end mt-auto", className), ...props })
);
DrawerFooter.displayName = "DrawerFooter";
var DrawerTitle = React27.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime38.jsx)(DialogPrimitive2.Title, { ref, className: cn("text-base font-semibold text-foreground pr-6", className), ...props }));
DrawerTitle.displayName = "DrawerTitle";
var DrawerDescription = React27.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime38.jsx)(DialogPrimitive2.Description, { ref, className: cn("mt-1 text-sm text-muted-foreground", className), ...props }));
DrawerDescription.displayName = "DrawerDescription";

// src/popover.tsx
var React28 = __toESM(require("react"), 1);
var PopoverPrimitive3 = __toESM(require("@radix-ui/react-popover"), 1);
var import_jsx_runtime39 = require("react/jsx-runtime");
var Popover = PopoverPrimitive3.Root;
var PopoverTrigger = PopoverPrimitive3.Trigger;
var PopoverAnchor = PopoverPrimitive3.Anchor;
var PopoverContent = React28.forwardRef(({ className, align = "center", sideOffset = 6, collisionPadding = 12, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime39.jsx)(PopoverPrimitive3.Portal, { children: /* @__PURE__ */ (0, import_jsx_runtime39.jsx)(ScrollLockTakeover, { children: /* @__PURE__ */ (0, import_jsx_runtime39.jsx)(
  PopoverPrimitive3.Content,
  {
    ref,
    align,
    sideOffset,
    collisionPadding,
    className: cn(
      "z-[120] w-72 rounded-xl border border-border bg-popover p-4 text-popover-foreground outline-none",
      elevation.popover,
      "data-[state=open]:opacity-100 data-[state=closed]:opacity-0 transition-opacity duration-150",
      className
    ),
    ...props
  }
) }) }));
PopoverContent.displayName = PopoverPrimitive3.Content.displayName;

// src/tooltip.tsx
var React29 = __toESM(require("react"), 1);
var TooltipPrimitive = __toESM(require("@radix-ui/react-tooltip"), 1);
var import_jsx_runtime40 = require("react/jsx-runtime");
var TooltipProvider = TooltipPrimitive.Provider;
var Tooltip = TooltipPrimitive.Root;
var TooltipTrigger = TooltipPrimitive.Trigger;
var TooltipContent = React29.forwardRef(({ className, sideOffset = 6, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime40.jsx)(TooltipPrimitive.Portal, { children: /* @__PURE__ */ (0, import_jsx_runtime40.jsx)(
  TooltipPrimitive.Content,
  {
    ref,
    sideOffset,
    className: cn(
      "z-[130] max-w-xs overflow-hidden rounded-lg border border-border bg-popover px-3 py-2 text-sm leading-snug text-popover-foreground",
      elevation.tooltip,
      className
    ),
    ...props
  }
) }));
TooltipContent.displayName = TooltipPrimitive.Content.displayName;

// src/menu.tsx
var import_react7 = require("react");
var import_jsx_runtime41 = require("react/jsx-runtime");
var MenuDivider = (0, import_react7.forwardRef)(
  ({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime41.jsx)(
    "hr",
    {
      ref,
      className: cn("h-px bg-border border-none my-1", className),
      ...props
    }
  )
);
MenuDivider.displayName = "MenuDivider";
var MenuSection = (0, import_react7.forwardRef)(
  ({ label, children, className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime41.jsxs)("div", { ref, className: cn("flex flex-col", className), ...props, children: [
    label && /* @__PURE__ */ (0, import_jsx_runtime41.jsx)("span", { className: "text-[11px] font-semibold uppercase tracking-wider text-muted-foreground px-2 py-1.5 mt-2 first:mt-0 select-none", children: label }),
    children
  ] })
);
MenuSection.displayName = "MenuSection";
var menuItemBaseClasses = "flex items-center gap-2.5 px-2 py-2 rounded-lg text-sm transition-colors duration-pg-fast ease-pg-standard w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/35";
var MenuItem = (0, import_react7.forwardRef)(
  (props, ref) => {
    const {
      icon,
      rightContent,
      isSelected,
      isDanger,
      children,
      className,
      ...rest
    } = props;
    const resolvedClasses = cn(
      menuItemBaseClasses,
      !isDanger && !isSelected && "text-muted-foreground hover:bg-muted hover:text-foreground",
      isSelected && !isDanger && "bg-muted text-foreground font-medium",
      isDanger && "text-destructive hover:bg-destructive/10",
      rest.disabled && "opacity-50 cursor-not-allowed pointer-events-none",
      className
    );
    const content = /* @__PURE__ */ (0, import_jsx_runtime41.jsxs)(import_jsx_runtime41.Fragment, { children: [
      icon && /* @__PURE__ */ (0, import_jsx_runtime41.jsx)("span", { className: "size-4 shrink-0 flex items-center justify-center [&>svg]:size-4", children: icon }),
      /* @__PURE__ */ (0, import_jsx_runtime41.jsx)("span", { className: "flex-1 text-left truncate", children }),
      rightContent && /* @__PURE__ */ (0, import_jsx_runtime41.jsx)("span", { className: "ml-auto shrink-0", children: rightContent })
    ] });
    if ("href" in props && props.href !== void 0) {
      const { href, ...anchorRest } = rest;
      return /* @__PURE__ */ (0, import_jsx_runtime41.jsx)(
        "a",
        {
          ref,
          href,
          className: resolvedClasses,
          ...anchorRest,
          children: content
        }
      );
    }
    const { disabled, ...buttonRest } = rest;
    return /* @__PURE__ */ (0, import_jsx_runtime41.jsx)(
      "button",
      {
        ref,
        type: "button",
        disabled,
        className: resolvedClasses,
        ...buttonRest,
        children: content
      }
    );
  }
);
MenuItem.displayName = "MenuItem";
var Menu = (0, import_react7.forwardRef)(
  ({ children, className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime41.jsx)(
    "nav",
    {
      ref,
      className: cn("flex flex-col", className),
      ...props,
      children
    }
  )
);
Menu.displayName = "Menu";

// src/dropdown-menu.tsx
var React30 = __toESM(require("react"), 1);
var DropdownMenuPrimitive = __toESM(require("@radix-ui/react-dropdown-menu"), 1);
var import_lucide_react18 = require("lucide-react");
var import_jsx_runtime42 = require("react/jsx-runtime");
var DropdownMenu = DropdownMenuPrimitive.Root;
var DropdownMenuTrigger = DropdownMenuPrimitive.Trigger;
var DropdownMenuGroup = DropdownMenuPrimitive.Group;
var DropdownMenuPortal = DropdownMenuPrimitive.Portal;
var DropdownMenuSub = DropdownMenuPrimitive.Sub;
var DropdownMenuRadioGroup = DropdownMenuPrimitive.RadioGroup;
var DropdownMenuSubTrigger = React30.forwardRef(({ className, inset, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime42.jsxs)(
  DropdownMenuPrimitive.SubTrigger,
  {
    ref,
    className: cn(
      // Matches DropdownMenuItem: a submenu row sits in the same list as the
      // plain rows, so it cannot be a different size from them.
      "flex cursor-default select-none items-center gap-2 rounded-lg px-2.5 py-1.5 text-[13px] outline-none",
      "focus:bg-muted data-[state=open]:bg-muted",
      inset && "pl-8",
      className
    ),
    ...props,
    children: [
      children,
      /* @__PURE__ */ (0, import_jsx_runtime42.jsx)(import_lucide_react18.ChevronRight, { className: "ml-auto h-4 w-4 text-muted-foreground" })
    ]
  }
));
DropdownMenuSubTrigger.displayName = DropdownMenuPrimitive.SubTrigger.displayName;
var DropdownMenuSubContent = React30.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime42.jsx)(
  DropdownMenuPrimitive.SubContent,
  {
    ref,
    className: cn(
      "z-[130] min-w-[8rem] overflow-hidden rounded-xl border border-border bg-popover p-1.5 text-popover-foreground",
      elevation.popover,
      "data-[state=open]:opacity-100 data-[state=closed]:opacity-0 transition-opacity duration-150",
      className
    ),
    ...props
  }
));
DropdownMenuSubContent.displayName = DropdownMenuPrimitive.SubContent.displayName;
var DropdownMenuContent = React30.forwardRef(({ className, sideOffset = 8, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime42.jsx)(DropdownMenuPrimitive.Portal, { children: /* @__PURE__ */ (0, import_jsx_runtime42.jsx)(
  DropdownMenuPrimitive.Content,
  {
    ref,
    sideOffset,
    className: cn(
      "z-[130] min-w-[11rem] overflow-hidden rounded-xl border border-border bg-popover p-1.5 text-popover-foreground",
      elevation.popover,
      "data-[state=open]:opacity-100 data-[state=closed]:opacity-0 transition-opacity duration-150",
      className
    ),
    ...props
  }
) }));
DropdownMenuContent.displayName = DropdownMenuPrimitive.Content.displayName;
var DropdownMenuItem = React30.forwardRef(({ className, inset, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime42.jsx)(
  DropdownMenuPrimitive.Item,
  {
    ref,
    className: cn(
      // 13px / tighter padding: a menu drops out of a toolbar button or a
      // compact table control, and at 15px with 10px vertical padding it read
      // as a larger, separate UI than the control that opened it.
      "relative flex cursor-default select-none items-center gap-2 rounded-lg px-2.5 py-1.5 text-[13px] outline-none transition-colors",
      "focus:bg-muted focus:text-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
      inset && "pl-8",
      className
    ),
    ...props
  }
));
DropdownMenuItem.displayName = DropdownMenuPrimitive.Item.displayName;
var DropdownMenuCheckboxItem = React30.forwardRef(({ className, children, checked, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime42.jsxs)(
  DropdownMenuPrimitive.CheckboxItem,
  {
    ref,
    className: cn(
      // Matches DropdownMenuItem. `pl-8` stays: that gutter is the check /
      // dot indicator's, not padding.
      "relative flex cursor-default select-none items-center rounded-lg py-1.5 pl-8 pr-2.5 text-[13px] outline-none transition-colors",
      "focus:bg-muted focus:text-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
      className
    ),
    checked,
    ...props,
    children: [
      /* @__PURE__ */ (0, import_jsx_runtime42.jsx)("span", { className: "absolute left-2 flex h-3.5 w-3.5 items-center justify-center", children: /* @__PURE__ */ (0, import_jsx_runtime42.jsx)(DropdownMenuPrimitive.ItemIndicator, { children: /* @__PURE__ */ (0, import_jsx_runtime42.jsx)(import_lucide_react18.Check, { className: "h-4 w-4 text-primary" }) }) }),
      children
    ]
  }
));
DropdownMenuCheckboxItem.displayName = DropdownMenuPrimitive.CheckboxItem.displayName;
var DropdownMenuRadioItem = React30.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime42.jsxs)(
  DropdownMenuPrimitive.RadioItem,
  {
    ref,
    className: cn(
      // Matches DropdownMenuItem. `pl-8` stays: that gutter is the check /
      // dot indicator's, not padding.
      "relative flex cursor-default select-none items-center rounded-lg py-1.5 pl-8 pr-2.5 text-[13px] outline-none transition-colors",
      "focus:bg-muted focus:text-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
      className
    ),
    ...props,
    children: [
      /* @__PURE__ */ (0, import_jsx_runtime42.jsx)("span", { className: "absolute left-2 flex h-3.5 w-3.5 items-center justify-center", children: /* @__PURE__ */ (0, import_jsx_runtime42.jsx)(DropdownMenuPrimitive.ItemIndicator, { children: /* @__PURE__ */ (0, import_jsx_runtime42.jsx)(import_lucide_react18.Circle, { className: "h-2 w-2 fill-current text-primary" }) }) }),
      children
    ]
  }
));
DropdownMenuRadioItem.displayName = DropdownMenuPrimitive.RadioItem.displayName;
var DropdownMenuLabel = React30.forwardRef(({ className, inset, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime42.jsx)(
  DropdownMenuPrimitive.Label,
  {
    ref,
    className: cn("px-2 py-1.5 text-xs font-semibold text-muted-foreground", inset && "pl-8", className),
    ...props
  }
));
DropdownMenuLabel.displayName = DropdownMenuPrimitive.Label.displayName;
var DropdownMenuSeparator = React30.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime42.jsx)(DropdownMenuPrimitive.Separator, { ref, className: cn("-mx-1 my-1 h-px bg-border", className), ...props }));
DropdownMenuSeparator.displayName = DropdownMenuPrimitive.Separator.displayName;
function DropdownMenuShortcut({ className, ...props }) {
  return /* @__PURE__ */ (0, import_jsx_runtime42.jsx)("span", { className: cn("ml-auto text-[10px] tracking-wide text-muted-foreground", className), ...props });
}

// src/select.tsx
var React31 = __toESM(require("react"), 1);
var SelectPrimitive = __toESM(require("@radix-ui/react-select"), 1);
var import_lucide_react19 = require("lucide-react");
var import_jsx_runtime43 = require("react/jsx-runtime");
var Select = SelectPrimitive.Root;
var SelectGroup = SelectPrimitive.Group;
var SelectValue = SelectPrimitive.Value;
var selectTriggerSizes = {
  md: "h-11 min-h-11 gap-2.5 px-4 py-2 text-[15px]",
  sm: "h-7 min-h-7 w-auto gap-1 px-2 py-0 text-[12px]"
};
var SelectTrigger = React31.forwardRef(({ className, children, size = "md", ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime43.jsxs)(
  SelectPrimitive.Trigger,
  {
    ref,
    className: cn(
      "flex w-full items-center justify-between rounded-lg border border-border bg-card text-foreground outline-none",
      elevation.field,
      selectTriggerSizes[size],
      "ring-ring/50 focus-visible:ring-2 disabled:cursor-not-allowed disabled:opacity-50",
      "[&>span]:line-clamp-1",
      className
    ),
    ...props,
    children: [
      children,
      /* @__PURE__ */ (0, import_jsx_runtime43.jsx)(SelectPrimitive.Icon, { asChild: true, children: /* @__PURE__ */ (0, import_jsx_runtime43.jsx)(import_lucide_react19.ChevronDown, { className: "h-4 w-4 shrink-0 text-muted-foreground opacity-70" }) })
    ]
  }
));
SelectTrigger.displayName = SelectPrimitive.Trigger.displayName;
var SelectScrollUpButton = React31.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime43.jsx)(
  SelectPrimitive.ScrollUpButton,
  {
    ref,
    className: cn("flex cursor-default items-center justify-center py-1 text-muted-foreground", className),
    ...props,
    children: /* @__PURE__ */ (0, import_jsx_runtime43.jsx)(import_lucide_react19.ChevronUp, { className: "h-4 w-4" })
  }
));
SelectScrollUpButton.displayName = SelectPrimitive.ScrollUpButton.displayName;
var SelectScrollDownButton = React31.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime43.jsx)(
  SelectPrimitive.ScrollDownButton,
  {
    ref,
    className: cn("flex cursor-default items-center justify-center py-1 text-muted-foreground", className),
    ...props,
    children: /* @__PURE__ */ (0, import_jsx_runtime43.jsx)(import_lucide_react19.ChevronDown, { className: "h-4 w-4" })
  }
));
SelectScrollDownButton.displayName = SelectPrimitive.ScrollDownButton.displayName;
var SelectContent = React31.forwardRef(({ className, children, position = "popper", ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime43.jsx)(SelectPrimitive.Portal, { children: /* @__PURE__ */ (0, import_jsx_runtime43.jsxs)(
  SelectPrimitive.Content,
  {
    ref,
    className: cn(
      "relative z-[120] max-h-[min(24rem,var(--radix-select-content-available-height))] min-w-[var(--radix-select-trigger-width)] overflow-hidden rounded-xl border border-border bg-popover text-popover-foreground",
      elevation.popover,
      "data-[state=open]:opacity-100 data-[state=closed]:opacity-0 transition-opacity duration-150",
      position === "popper" && "data-[side=bottom]:translate-y-1 data-[side=left]:-translate-x-1 data-[side=right]:translate-x-1 data-[side=top]:-translate-y-1",
      className
    ),
    position,
    ...props,
    children: [
      /* @__PURE__ */ (0, import_jsx_runtime43.jsx)(SelectScrollUpButton, {}),
      /* @__PURE__ */ (0, import_jsx_runtime43.jsx)(
        SelectPrimitive.Viewport,
        {
          className: cn(
            "p-1 max-h-72 overflow-y-auto",
            position === "popper" && "w-full min-w-[var(--radix-select-trigger-width)]"
          ),
          children
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime43.jsx)(SelectScrollDownButton, {})
    ]
  }
) }));
SelectContent.displayName = SelectPrimitive.Content.displayName;
var SelectLabel = React31.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime43.jsx)(SelectPrimitive.Label, { ref, className: cn("px-2 py-1.5 text-xs font-medium text-muted-foreground", className), ...props }));
SelectLabel.displayName = SelectPrimitive.Label.displayName;
var SelectItem = React31.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime43.jsxs)(
  SelectPrimitive.Item,
  {
    ref,
    className: cn(
      "relative flex w-full cursor-default select-none items-center rounded-lg py-2 pl-2 pr-8 text-sm outline-none",
      "focus:bg-muted focus:text-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
      className
    ),
    ...props,
    children: [
      /* @__PURE__ */ (0, import_jsx_runtime43.jsx)("span", { className: "absolute right-2 flex h-3.5 w-3.5 items-center justify-center", children: /* @__PURE__ */ (0, import_jsx_runtime43.jsx)(SelectPrimitive.ItemIndicator, { children: /* @__PURE__ */ (0, import_jsx_runtime43.jsx)(import_lucide_react19.Check, { className: "h-4 w-4 text-primary" }) }) }),
      /* @__PURE__ */ (0, import_jsx_runtime43.jsx)(SelectPrimitive.ItemText, { children })
    ]
  }
));
SelectItem.displayName = SelectPrimitive.Item.displayName;
var SelectSeparator = React31.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime43.jsx)(SelectPrimitive.Separator, { ref, className: cn("-mx-1 my-1 h-px bg-border", className), ...props }));
SelectSeparator.displayName = SelectPrimitive.Separator.displayName;

// src/command.tsx
var React32 = __toESM(require("react"), 1);
var import_lucide_react20 = require("lucide-react");
var import_jsx_runtime44 = require("react/jsx-runtime");
var Command = React32.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime44.jsx)("div", { ref, className: cn("bg-card rounded-xl border border-border overflow-hidden", elevation.popover, className), ...props }));
Command.displayName = "Command";
var CommandInput = React32.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime44.jsxs)("div", { className: "flex items-center gap-2 border-b border-border px-3 h-11", children: [
  /* @__PURE__ */ (0, import_jsx_runtime44.jsx)(import_lucide_react20.Search, { className: "size-4 shrink-0 text-muted-foreground", "aria-hidden": true }),
  /* @__PURE__ */ (0, import_jsx_runtime44.jsx)("input", { ref, className: cn("flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed", className), ...props })
] }));
CommandInput.displayName = "CommandInput";
var CommandList = React32.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime44.jsx)("div", { ref, className: cn("max-h-72 overflow-y-auto py-1", className), role: "listbox", ...props }));
CommandList.displayName = "CommandList";
var CommandEmpty = React32.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime44.jsx)("div", { ref, className: cn("text-sm text-muted-foreground text-center py-6", className), ...props }));
CommandEmpty.displayName = "CommandEmpty";
var CommandGroup = React32.forwardRef(({ className, heading, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime44.jsxs)("div", { ref, className: cn("px-1 py-1", className), role: "group", ...props, children: [
  heading && /* @__PURE__ */ (0, import_jsx_runtime44.jsx)("div", { className: "px-2 py-1.5 text-xs font-semibold text-muted-foreground uppercase tracking-wider", children: heading }),
  children
] }));
CommandGroup.displayName = "CommandGroup";
var CommandItem = React32.forwardRef(({ className, selected, disabled, onSelect, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime44.jsx)(
  "div",
  {
    ref,
    role: "option",
    "aria-selected": selected,
    "aria-disabled": disabled,
    onClick: disabled ? void 0 : onSelect,
    className: cn(
      "flex items-center gap-2 px-2 py-1.5 rounded-md text-sm cursor-pointer transition-colors duration-pg-fast ease-pg-standard select-none",
      selected ? "bg-muted text-foreground" : "text-foreground hover:bg-muted",
      disabled && "pointer-events-none opacity-50",
      className
    ),
    ...props,
    children
  }
));
CommandItem.displayName = "CommandItem";
var CommandSeparator = React32.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime44.jsx)("div", { ref, className: cn("h-px bg-border my-1 -mx-1", className), ...props }));
CommandSeparator.displayName = "CommandSeparator";
var CommandShortcut = React32.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime44.jsx)("span", { ref, className: cn("ml-auto text-xs text-muted-foreground tracking-widest", className), ...props }));
CommandShortcut.displayName = "CommandShortcut";

// src/tabs.tsx
var React33 = __toESM(require("react"), 1);
var TabsPrimitive = __toESM(require("@radix-ui/react-tabs"), 1);
var import_jsx_runtime45 = require("react/jsx-runtime");
var Tabs = TabsPrimitive.Root;
var TabsList = React33.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime45.jsx)(
  TabsPrimitive.List,
  {
    ref,
    className: cn(
      "inline-flex h-9 items-center justify-center gap-0.5 rounded-lg border border-border bg-muted/40 p-0.5 text-muted-foreground",
      className
    ),
    ...props
  }
));
TabsList.displayName = TabsPrimitive.List.displayName;
var TabsTrigger = React33.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime45.jsx)(
  TabsPrimitive.Trigger,
  {
    ref,
    className: cn(
      "inline-flex items-center justify-center whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium transition-colors",
      "ring-ring/50 focus-visible:outline-none focus-visible:ring-2",
      "data-[state=active]:bg-card data-[state=active]:text-foreground data-[state=active]:shadow-sm",
      "disabled:pointer-events-none disabled:opacity-50",
      className
    ),
    ...props
  }
));
TabsTrigger.displayName = TabsPrimitive.Trigger.displayName;
var TabsContent = React33.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime45.jsx)(
  TabsPrimitive.Content,
  {
    ref,
    className: cn(
      "mt-3 outline-none ring-ring/50 focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-lg",
      className
    ),
    ...props
  }
));
TabsContent.displayName = TabsPrimitive.Content.displayName;

// src/tab-presets.tsx
var import_react9 = require("react");

// src/scroll-fade.ts
var import_react8 = require("react");
var SCROLL_FADE_X_CLASSES = "data-[scroll-overflow=true]:overflow-x-auto data-[scroll-overflow=true]:[scrollbar-width:none] data-[scroll-overflow=true]:[&::-webkit-scrollbar]:hidden data-[scroll-overflow=true]:[mask-image:linear-gradient(to_right,transparent,#000_var(--scroll-fade-start,0px),#000_calc(100%_-_var(--scroll-fade-end,0px)),transparent)]";
function useScrollFade(ref, size = 28) {
  (0, import_react8.useEffect)(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => {
      el.dataset.scrollOverflow = String(el.scrollWidth - el.clientWidth > 1);
      const rest = el.scrollWidth - el.clientWidth - el.scrollLeft;
      el.style.setProperty(
        "--scroll-fade-start",
        el.scrollLeft > 1 ? `${size}px` : "0px"
      );
      el.style.setProperty("--scroll-fade-end", rest > 1 ? `${size}px` : "0px");
    };
    update();
    el.addEventListener("scroll", update, { passive: true });
    const observer = new ResizeObserver(update);
    observer.observe(el);
    for (const child of Array.from(el.children)) observer.observe(child);
    return () => {
      el.removeEventListener("scroll", update);
      observer.disconnect();
    };
  }, [ref, size]);
}

// src/tab-presets.tsx
var import_jsx_runtime46 = require("react/jsx-runtime");
function UnderlineTabs({
  tabs,
  value,
  onValueChange,
  actions,
  className
}) {
  const tabRefs = (0, import_react9.useRef)({});
  const listRef = (0, import_react9.useRef)(null);
  const [indicator, setIndicator] = (0, import_react9.useState)(null);
  useScrollFade(listRef);
  (0, import_react9.useEffect)(() => {
    const el = tabRefs.current[value];
    if (!el) return;
    const measure = () => {
      const next = { left: el.offsetLeft, width: el.offsetWidth };
      setIndicator(
        (prev) => prev && prev.left === next.left && prev.width === next.width ? prev : next
      );
    };
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    if (el.parentElement) observer.observe(el.parentElement);
    const list = listRef.current;
    if (list && list.scrollWidth > list.clientWidth) {
      const start = el.offsetLeft;
      const end = start + el.offsetWidth;
      if (start < list.scrollLeft || end > list.scrollLeft + list.clientWidth) {
        list.scrollLeft = Math.max(0, start - 24);
      }
    }
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [value]);
  return /* @__PURE__ */ (0, import_jsx_runtime46.jsx)(Tabs, { value, onValueChange, className, children: /* @__PURE__ */ (0, import_jsx_runtime46.jsxs)("div", { className: "flex flex-wrap items-center justify-between gap-3", children: [
    /* @__PURE__ */ (0, import_jsx_runtime46.jsxs)(
      TabsList,
      {
        ref: listRef,
        className: cn(
          "relative h-auto max-w-full min-w-0 justify-start gap-5 rounded-none border-0 bg-transparent p-0",
          SCROLL_FADE_X_CLASSES
        ),
        children: [
          tabs.map((tab) => /* @__PURE__ */ (0, import_jsx_runtime46.jsx)(
            TabsTrigger,
            {
              ref: (el) => {
                tabRefs.current[tab.value] = el;
              },
              value: tab.value,
              className: "h-auto shrink-0 rounded-none px-0 py-2.5 text-[13px] font-medium text-muted-foreground shadow-none data-[state=active]:bg-transparent data-[state=active]:text-primary data-[state=active]:shadow-none",
              children: tab.label
            },
            tab.value
          )),
          /* @__PURE__ */ (0, import_jsx_runtime46.jsx)(
            "span",
            {
              "aria-hidden": true,
              className: "absolute bottom-0 h-0.5 bg-primary transition-all duration-200 ease-out",
              style: {
                left: indicator?.left ?? 0,
                width: indicator?.width ?? 0,
                opacity: indicator ? 1 : 0
              }
            }
          )
        ]
      }
    ),
    actions ? /* @__PURE__ */ (0, import_jsx_runtime46.jsx)("div", { className: "flex shrink-0 items-center gap-2", children: actions }) : null
  ] }) });
}
function SegmentedTabs({
  options,
  value,
  onValueChange,
  label = "Options",
  collapseToSelect = true,
  className
}) {
  const listRef = (0, import_react9.useRef)(null);
  useScrollFade(listRef);
  return /* @__PURE__ */ (0, import_jsx_runtime46.jsxs)(import_jsx_runtime46.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime46.jsx)(
      Tabs,
      {
        value,
        onValueChange: (next) => onValueChange(next),
        className: cn(collapseToSelect && "hidden md:block", className),
        children: /* @__PURE__ */ (0, import_jsx_runtime46.jsx)(
          TabsList,
          {
            ref: listRef,
            "aria-label": label,
            className: cn(
              "h-auto max-w-full min-w-0 justify-start gap-4 rounded-none border-0 bg-transparent p-0",
              SCROLL_FADE_X_CLASSES
            ),
            children: options.map((option) => /* @__PURE__ */ (0, import_jsx_runtime46.jsx)(
              TabsTrigger,
              {
                value: option.value,
                className: "h-auto shrink-0 rounded-none border-b-2 border-transparent px-0 py-1 text-[13px] font-medium text-muted-foreground shadow-none data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:text-primary data-[state=active]:shadow-none",
                children: option.label
              },
              option.value
            ))
          }
        )
      }
    ),
    collapseToSelect ? /* @__PURE__ */ (0, import_jsx_runtime46.jsxs)(Select, { value, onValueChange: (next) => onValueChange(next), children: [
      /* @__PURE__ */ (0, import_jsx_runtime46.jsx)(SelectTrigger, { className: "h-8 w-auto max-w-full min-w-[9.5rem] md:hidden", "aria-label": label, children: /* @__PURE__ */ (0, import_jsx_runtime46.jsx)(SelectValue, {}) }),
      /* @__PURE__ */ (0, import_jsx_runtime46.jsx)(SelectContent, { children: options.map((option) => /* @__PURE__ */ (0, import_jsx_runtime46.jsx)(SelectItem, { value: option.value, children: option.label }, option.value)) })
    ] }) : null
  ] });
}

// src/accordion.tsx
var React34 = __toESM(require("react"), 1);
var AccordionPrimitive = __toESM(require("@radix-ui/react-accordion"), 1);
var import_lucide_react21 = require("lucide-react");
var import_jsx_runtime47 = require("react/jsx-runtime");
var Accordion = AccordionPrimitive.Root;
var AccordionItem = React34.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime47.jsx)(
  AccordionPrimitive.Item,
  {
    ref,
    className: cn("border-b border-border last:border-b-0", className),
    ...props
  }
));
AccordionItem.displayName = "AccordionItem";
var AccordionTrigger = React34.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime47.jsx)(AccordionPrimitive.Header, { className: "flex", children: /* @__PURE__ */ (0, import_jsx_runtime47.jsxs)(
  AccordionPrimitive.Trigger,
  {
    ref,
    className: cn(
      "flex w-full items-center justify-between py-4 text-sm font-medium text-foreground",
      "hover:text-primary transition-colors duration-pg-fast ease-pg-standard",
      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/35",
      "[&[data-state=open]>svg]:rotate-180",
      className
    ),
    ...props,
    children: [
      children,
      /* @__PURE__ */ (0, import_jsx_runtime47.jsx)(import_lucide_react21.ChevronDown, { className: "h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-pg-fast ease-pg-standard" })
    ]
  }
) }));
AccordionTrigger.displayName = "AccordionTrigger";
var AccordionContent = React34.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime47.jsx)(
  AccordionPrimitive.Content,
  {
    ref,
    className: cn(
      "overflow-hidden text-sm text-muted-foreground",
      "data-[state=open]:animate-accordion-down data-[state=closed]:animate-accordion-up",
      className
    ),
    style: {
      "--accordion-content-height": "var(--radix-accordion-content-height)"
    },
    ...props,
    children: /* @__PURE__ */ (0, import_jsx_runtime47.jsx)("div", { className: cn("pb-4 pt-0", className), children })
  }
));
AccordionContent.displayName = "AccordionContent";

// src/alert.tsx
var React35 = __toESM(require("react"), 1);
var import_lucide_react22 = require("lucide-react");
var import_jsx_runtime48 = require("react/jsx-runtime");
var variantStyles = {
  info: "bg-blue-50 border-blue-200 text-blue-900 dark:bg-blue-950/30 dark:border-blue-800 dark:text-blue-200",
  success: "bg-green-50 border-green-200 text-green-900 dark:bg-green-950/30 dark:border-green-800 dark:text-green-200",
  warning: "bg-amber-50 border-amber-200 text-amber-900 dark:bg-amber-950/30 dark:border-amber-800 dark:text-amber-200",
  error: "bg-red-50 border-red-200 text-red-900 dark:bg-red-950/30 dark:border-red-800 dark:text-red-200",
  neutral: "bg-muted border-border text-foreground"
};
var variantIcons = {
  info: import_lucide_react22.Info,
  success: import_lucide_react22.CheckCircle2,
  warning: import_lucide_react22.AlertTriangle,
  error: import_lucide_react22.XCircle,
  neutral: import_lucide_react22.Info
};
var Alert = React35.forwardRef(
  ({ className, variant = "info", dismissible, onDismiss, children, ...props }, ref) => {
    const Icon2 = variantIcons[variant];
    return /* @__PURE__ */ (0, import_jsx_runtime48.jsxs)(
      "div",
      {
        ref,
        role: "alert",
        className: cn("relative flex gap-3 rounded-xl border p-4", elevation.surface, variantStyles[variant], className),
        ...props,
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime48.jsx)(Icon2, { className: "mt-0.5 size-4 shrink-0", "aria-hidden": true }),
          /* @__PURE__ */ (0, import_jsx_runtime48.jsx)("div", { className: "flex-1 min-w-0", children }),
          dismissible && /* @__PURE__ */ (0, import_jsx_runtime48.jsx)(
            "button",
            {
              type: "button",
              onClick: onDismiss,
              className: "shrink-0 rounded-md p-0.5 opacity-60 hover:opacity-100 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/35",
              "aria-label": "Dismiss",
              children: /* @__PURE__ */ (0, import_jsx_runtime48.jsx)(import_lucide_react22.X, { className: "size-4" })
            }
          )
        ]
      }
    );
  }
);
Alert.displayName = "Alert";
var AlertTitle = React35.forwardRef(
  ({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime48.jsx)("h5", { ref, className: cn("mb-1 text-sm font-semibold leading-none", className), ...props })
);
AlertTitle.displayName = "AlertTitle";
var AlertDescription = React35.forwardRef(
  ({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime48.jsx)("p", { ref, className: cn("text-sm opacity-90 leading-relaxed", className), ...props })
);
AlertDescription.displayName = "AlertDescription";
var Banner = React35.forwardRef(
  ({ className, variant = "info", dismissible, onDismiss, children, ...props }, ref) => {
    const Icon2 = variantIcons[variant];
    return /* @__PURE__ */ (0, import_jsx_runtime48.jsxs)(
      "div",
      {
        ref,
        role: "banner",
        className: cn("flex items-center gap-3 border-b px-4 py-3", variantStyles[variant], className),
        ...props,
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime48.jsx)(Icon2, { className: "size-4 shrink-0", "aria-hidden": true }),
          /* @__PURE__ */ (0, import_jsx_runtime48.jsx)("div", { className: "flex-1 min-w-0 text-sm", children }),
          dismissible && /* @__PURE__ */ (0, import_jsx_runtime48.jsx)(
            "button",
            {
              type: "button",
              onClick: onDismiss,
              className: "shrink-0 rounded-md p-0.5 opacity-60 hover:opacity-100 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/35",
              "aria-label": "Dismiss",
              children: /* @__PURE__ */ (0, import_jsx_runtime48.jsx)(import_lucide_react22.X, { className: "size-4" })
            }
          )
        ]
      }
    );
  }
);
Banner.displayName = "Banner";

// src/callout.tsx
var React36 = __toESM(require("react"), 1);
var import_lucide_react23 = require("lucide-react");
var import_jsx_runtime49 = require("react/jsx-runtime");
var variantStyles2 = {
  info: "bg-blue-50 border-blue-200 text-blue-900 dark:bg-blue-950/30 dark:border-blue-800 dark:text-blue-200",
  success: "bg-green-50 border-green-200 text-green-900 dark:bg-green-950/30 dark:border-green-800 dark:text-green-200",
  warning: "bg-amber-50 border-amber-200 text-amber-900 dark:bg-amber-950/30 dark:border-amber-800 dark:text-amber-200",
  error: "bg-red-50 border-red-200 text-red-900 dark:bg-red-950/30 dark:border-red-800 dark:text-red-200",
  neutral: "bg-muted border-border text-foreground",
  discovery: "bg-purple-50 border-purple-200 text-purple-900 dark:bg-purple-950/30 dark:border-purple-800 dark:text-purple-200"
};
var variantIcons2 = {
  info: import_lucide_react23.Info,
  success: import_lucide_react23.CheckCircle2,
  warning: import_lucide_react23.AlertTriangle,
  error: import_lucide_react23.XCircle,
  neutral: import_lucide_react23.Info,
  discovery: import_lucide_react23.Sparkles
};
var Callout = React36.forwardRef(
  ({ className, variant = "info", children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime49.jsx)("div", { ref, className: cn("flex gap-3 rounded-xl border p-4", variantStyles2[variant], className), ...props, children })
);
Callout.displayName = "Callout";
var CalloutIcon = React36.forwardRef(
  ({ className, variant = "info", ...props }, ref) => {
    const Icon2 = variantIcons2[variant];
    return /* @__PURE__ */ (0, import_jsx_runtime49.jsx)("div", { ref, className: cn("mt-0.5 shrink-0", className), ...props, children: /* @__PURE__ */ (0, import_jsx_runtime49.jsx)(Icon2, { className: "size-4", "aria-hidden": true }) });
  }
);
CalloutIcon.displayName = "CalloutIcon";
var CalloutTitle = React36.forwardRef(
  ({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime49.jsx)("p", { ref, className: cn("text-sm font-semibold", className), ...props })
);
CalloutTitle.displayName = "CalloutTitle";
var CalloutText = React36.forwardRef(
  ({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime49.jsx)("p", { ref, className: cn("mt-1 text-sm opacity-90 leading-relaxed", className), ...props })
);
CalloutText.displayName = "CalloutText";

// src/section-message.tsx
var React37 = __toESM(require("react"), 1);
var import_lucide_react24 = require("lucide-react");
var import_jsx_runtime50 = require("react/jsx-runtime");
var variantConfig = {
  info: {
    border: "border-l-blue-500",
    bg: "bg-blue-50/60 dark:bg-blue-950/20",
    icon: import_lucide_react24.Info,
    iconColor: "text-blue-500 dark:text-blue-400"
  },
  success: {
    border: "border-l-green-500",
    bg: "bg-green-50/60 dark:bg-green-950/20",
    icon: import_lucide_react24.CheckCircle2,
    iconColor: "text-green-500 dark:text-green-400"
  },
  warning: {
    border: "border-l-amber-500",
    bg: "bg-amber-50/60 dark:bg-amber-950/20",
    icon: import_lucide_react24.AlertTriangle,
    iconColor: "text-amber-500 dark:text-amber-400"
  },
  error: {
    border: "border-l-red-500",
    bg: "bg-red-50/60 dark:bg-red-950/20",
    icon: import_lucide_react24.XCircle,
    iconColor: "text-red-500 dark:text-red-400"
  },
  discovery: {
    border: "border-l-purple-500",
    bg: "bg-purple-50/60 dark:bg-purple-950/20",
    icon: import_lucide_react24.Sparkles,
    iconColor: "text-purple-500 dark:text-purple-400"
  }
};
var SectionMessageVariantContext = React37.createContext("info");
var SectionMessage = React37.forwardRef(
  ({ className, variant = "info", children, ...props }, ref) => {
    const config = variantConfig[variant];
    const Icon2 = config.icon;
    return /* @__PURE__ */ (0, import_jsx_runtime50.jsx)(SectionMessageVariantContext.Provider, { value: variant, children: /* @__PURE__ */ (0, import_jsx_runtime50.jsxs)(
      "div",
      {
        ref,
        role: "region",
        className: cn(
          "flex w-full gap-4 rounded-xl border border-l-4 border-border p-5 transition-colors duration-pg-fast ease-pg-standard",
          elevation.surface,
          config.border,
          config.bg,
          className
        ),
        ...props,
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime50.jsx)(
            Icon2,
            {
              className: cn("mt-0.5 size-5 shrink-0", config.iconColor),
              "aria-hidden": true
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime50.jsx)("div", { className: "flex-1 min-w-0", children })
        ]
      }
    ) });
  }
);
SectionMessage.displayName = "SectionMessage";
var SectionMessageTitle = React37.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime50.jsx)(
  "h4",
  {
    ref,
    className: cn("text-sm font-semibold text-foreground mb-1", className),
    ...props
  }
));
SectionMessageTitle.displayName = "SectionMessageTitle";
var SectionMessageContent = React37.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime50.jsx)(
  "div",
  {
    ref,
    className: cn("text-sm text-muted-foreground leading-relaxed", className),
    ...props
  }
));
SectionMessageContent.displayName = "SectionMessageContent";
var SectionMessageActions = React37.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime50.jsx)(
  "div",
  {
    ref,
    className: cn("flex flex-wrap gap-2 mt-3", className),
    ...props
  }
));
SectionMessageActions.displayName = "SectionMessageActions";

// src/spinner.tsx
var React38 = __toESM(require("react"), 1);
var import_lucide_react25 = require("lucide-react");
var import_jsx_runtime51 = require("react/jsx-runtime");
var sizeMap = {
  xs: 12,
  sm: 16,
  md: 20,
  lg: 28,
  xl: 36
};
var colorMap = {
  primary: "text-primary",
  muted: "text-muted-foreground",
  white: "text-white",
  inherit: ""
};
var Spinner = React38.forwardRef(
  ({ className, size = "md", color = "primary", ...props }, ref) => {
    const px = sizeMap[size];
    return /* @__PURE__ */ (0, import_jsx_runtime51.jsxs)(
      "span",
      {
        ref,
        "data-slot": "spinner",
        role: "status",
        "aria-label": "Loading",
        className: cn("inline-flex items-center justify-center", colorMap[color], className),
        ...props,
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime51.jsx)(
            import_lucide_react25.Loader2,
            {
              width: px,
              height: px,
              className: "animate-spin",
              "aria-hidden": "true"
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime51.jsx)("span", { className: "sr-only", children: "Loading..." })
        ]
      }
    );
  }
);
Spinner.displayName = "Spinner";

// src/progress.tsx
var React39 = __toESM(require("react"), 1);
var ProgressPrimitive = __toESM(require("@radix-ui/react-progress"), 1);
var import_lucide_react26 = require("lucide-react");
var import_jsx_runtime52 = require("react/jsx-runtime");
var variantTrack = {
  default: "bg-primary",
  success: "bg-green-500",
  warning: "bg-amber-500",
  error: "bg-red-500"
};
var sizeClasses3 = {
  xs: "h-1",
  sm: "h-1.5",
  md: "h-2",
  lg: "h-3"
};
var Progress = React39.forwardRef(({ className, value, variant = "default", size = "md", label, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime52.jsxs)("div", { className: "w-full", children: [
  /* @__PURE__ */ (0, import_jsx_runtime52.jsx)(
    ProgressPrimitive.Root,
    {
      ref,
      className: cn("relative w-full overflow-hidden rounded-full bg-muted", sizeClasses3[size], className),
      ...props,
      value,
      children: /* @__PURE__ */ (0, import_jsx_runtime52.jsx)(
        ProgressPrimitive.Indicator,
        {
          className: cn("h-full w-full flex-1 transition-all duration-pg-slow ease-pg-standard", variantTrack[variant]),
          style: { transform: `translateX(-${100 - (value ?? 0)}%)` }
        }
      )
    }
  ),
  label && /* @__PURE__ */ (0, import_jsx_runtime52.jsxs)("p", { className: "mt-1 text-xs text-muted-foreground text-right", children: [
    value ?? 0,
    "%"
  ] })
] }));
Progress.displayName = "Progress";
var ProgressTracker = React39.forwardRef(
  ({ className, steps, variant = "default", ...props }, ref) => variant === "inline" ? /* @__PURE__ */ (0, import_jsx_runtime52.jsx)("ol", { ref, "aria-label": "Steps", className: cn("flex items-center gap-2", className), ...props, children: steps.map((step2, i) => /* @__PURE__ */ (0, import_jsx_runtime52.jsxs)(React39.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime52.jsxs)(
      "li",
      {
        "aria-current": step2.status === "current" ? "step" : void 0,
        className: cn(
          "flex items-center gap-1.5 text-xs font-medium",
          step2.status === "upcoming" ? "text-muted-foreground" : "text-foreground"
        ),
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime52.jsx)(
            "span",
            {
              className: cn(
                "flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-semibold",
                step2.status === "complete" && "bg-green-500/15 text-green-700 dark:text-green-400",
                step2.status === "current" && "bg-primary text-primary-foreground",
                step2.status === "upcoming" && "border border-border text-muted-foreground"
              ),
              children: step2.status === "complete" ? /* @__PURE__ */ (0, import_jsx_runtime52.jsx)(import_lucide_react26.Check, { className: "size-3", strokeWidth: 3 }) : i + 1
            }
          ),
          step2.label
        ]
      }
    ),
    i < steps.length - 1 && /* @__PURE__ */ (0, import_jsx_runtime52.jsx)("li", { "aria-hidden": "true", className: "h-px w-8 bg-border" })
  ] }, i)) }) : /* @__PURE__ */ (0, import_jsx_runtime52.jsx)("div", { ref, className: cn("flex items-start", className), ...props, children: steps.map((step2, i) => /* @__PURE__ */ (0, import_jsx_runtime52.jsxs)(React39.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime52.jsxs)("div", { className: "flex flex-col items-center gap-1.5 min-w-0", children: [
      /* @__PURE__ */ (0, import_jsx_runtime52.jsx)("div", { className: cn(
        "flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 text-sm font-semibold transition-colors",
        step2.status === "complete" && "bg-primary border-primary text-primary-foreground",
        step2.status === "current" && "bg-primary/10 border-primary text-primary",
        step2.status === "upcoming" && "bg-card border-border text-muted-foreground"
      ), children: step2.status === "complete" ? /* @__PURE__ */ (0, import_jsx_runtime52.jsx)(import_lucide_react26.Check, { className: "size-4", strokeWidth: 2.5 }) : i + 1 }),
      /* @__PURE__ */ (0, import_jsx_runtime52.jsxs)("div", { className: "text-center px-1", children: [
        /* @__PURE__ */ (0, import_jsx_runtime52.jsx)("p", { className: cn("text-xs font-medium", step2.status === "upcoming" ? "text-muted-foreground" : "text-foreground"), children: step2.label }),
        step2.description && /* @__PURE__ */ (0, import_jsx_runtime52.jsx)("p", { className: "text-[11px] text-muted-foreground mt-0.5", children: step2.description })
      ] })
    ] }),
    i < steps.length - 1 && /* @__PURE__ */ (0, import_jsx_runtime52.jsx)("div", { className: "flex-1 mt-4 mx-1", children: /* @__PURE__ */ (0, import_jsx_runtime52.jsx)("div", { className: cn("h-0.5 w-full rounded-full transition-colors", step2.status === "complete" ? "bg-primary" : "bg-border") }) })
  ] }, i)) })
);
ProgressTracker.displayName = "ProgressTracker";

// src/skeleton.tsx
var import_jsx_runtime53 = require("react/jsx-runtime");
function Shimmer({ className, rounded = "md" }) {
  const r = { sm: "rounded", md: "rounded-lg", lg: "rounded-xl", full: "rounded-full" }[rounded];
  return /* @__PURE__ */ (0, import_jsx_runtime53.jsx)("div", { className: cn("shimmer", r, className) });
}
function StatCardSkeleton() {
  return /* @__PURE__ */ (0, import_jsx_runtime53.jsxs)(
    "div",
    {
      className: cn(
        "bg-card text-card-foreground rounded-xl p-5 flex flex-col gap-3 border border-border",
        elevation.surface
      ),
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime53.jsxs)("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ (0, import_jsx_runtime53.jsx)(Shimmer, { className: "h-3 w-28" }),
          /* @__PURE__ */ (0, import_jsx_runtime53.jsx)(Shimmer, { className: "h-10 w-10", rounded: "full" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime53.jsx)(Shimmer, { className: "h-9 w-44 mt-1" }),
        /* @__PURE__ */ (0, import_jsx_runtime53.jsx)(Shimmer, { className: "h-3 w-32" })
      ]
    }
  );
}
function TableRowSkeleton({
  cols = 6,
  comfortable = false,
  density: densityProp,
  snug = false
}) {
  const density = densityProp ?? (comfortable ? "comfortable" : "default");
  const cellPad = density === "comfortable" ? "px-5 py-4" : density === "compact" ? snug ? "pl-1.5 pr-2.5 py-2.5" : "px-3 py-2.5" : "px-4 py-3.5";
  return /* @__PURE__ */ (0, import_jsx_runtime53.jsx)(
    "tr",
    {
      className: cn(
        "border-b border-border/60",
        density === "comfortable" && "min-h-[56px]",
        density === "compact" && "min-h-[44px]"
      ),
      children: Array.from({ length: cols }).map((_, i) => /* @__PURE__ */ (0, import_jsx_runtime53.jsx)("td", { className: cellPad, children: /* @__PURE__ */ (0, import_jsx_runtime53.jsx)(Shimmer, { className: cn("h-3.5", i === 0 ? "w-20" : i === cols - 1 ? "w-14" : "w-28") }) }, i))
    }
  );
}
function ChartSkeleton({ height = "h-48" }) {
  return /* @__PURE__ */ (0, import_jsx_runtime53.jsx)("div", { className: cn("flex items-end gap-2 px-2", height), children: [55, 72, 40, 88, 65, 82, 48, 95, 60, 70].map((h, i) => /* @__PURE__ */ (0, import_jsx_runtime53.jsx)("div", { className: "flex-1 shimmer rounded-t-md", style: { height: `${h}%` } }, i)) });
}

// src/data-table.tsx
var import_lucide_react27 = require("lucide-react");
var import_react10 = require("react");
var import_jsx_runtime54 = require("react/jsx-runtime");
function getPageRange(current, total) {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  const pages = [1];
  if (current > 3) pages.push("\u2026");
  const lo = Math.max(2, current - 1);
  const hi = Math.min(total - 1, current + 1);
  for (let p = lo; p <= hi; p++) pages.push(p);
  if (current < total - 2) pages.push("\u2026");
  pages.push(total);
  return pages;
}
var DEFAULT_COUNT_LABELS = { singular: "item", plural: "items" };
function normalizePagination(pagination, rowsHeld, internalPage) {
  if (pagination.mode === "none") {
    return {
      showFooter: false,
      sliceLocally: false,
      page: 1,
      // A footerless table shows every row it was given; guard against a
      // zero divisor for the range arithmetic that never renders.
      pageSize: rowsHeld || 1,
      summary: "none",
      countLabels: DEFAULT_COUNT_LABELS
    };
  }
  const shared = {
    showFooter: true,
    summary: pagination.summary ?? "range",
    countLabels: pagination.countLabels ?? DEFAULT_COUNT_LABELS,
    leading: pagination.leading,
    pageSizeOptions: pagination.pageSizeOptions,
    onPageSizeChange: pagination.onPageSizeChange
  };
  if (pagination.mode === "client") {
    const pageSize = pagination.pageSize ?? 10;
    const totalPages = Math.max(1, Math.ceil(rowsHeld / pageSize));
    return {
      ...shared,
      sliceLocally: true,
      // Clamped: rows filtered away under a later page would otherwise leave
      // an empty page with no pager to step back from it.
      page: Math.min(internalPage, totalPages),
      pageSize,
      total: rowsHeld,
      totalPages
    };
  }
  if (pagination.mode === "page") {
    return {
      ...shared,
      sliceLocally: false,
      page: pagination.page,
      pageSize: pagination.pageSize,
      total: pagination.total,
      totalPages: Math.max(1, Math.ceil(pagination.total / pagination.pageSize))
    };
  }
  return {
    ...shared,
    sliceLocally: false,
    page: pagination.page,
    pageSize: pagination.pageSize,
    hasNext: pagination.hasNext,
    hasPrev: pagination.hasPrev ?? pagination.page > 1,
    onNext: pagination.onNext,
    onPrev: pagination.onPrev
  };
}
function nextSortOrder(current, columnKey, directions) {
  if (!current || current.columnKey !== columnKey) {
    return { columnKey, order: directions[0] };
  }
  const at = directions.indexOf(current.order);
  const next = directions[at + 1];
  return next ? { columnKey, order: next } : null;
}
function SortIndicator({ order }) {
  const Glyph = order === "ascend" ? import_lucide_react27.ArrowUp : order === "descend" ? import_lucide_react27.ArrowDown : import_lucide_react27.ChevronsUpDown;
  return /* @__PURE__ */ (0, import_jsx_runtime54.jsx)(
    Glyph,
    {
      "aria-hidden": true,
      className: cn(
        "ml-1.5 h-3 w-3 shrink-0",
        order ? "text-primary" : "text-muted-foreground/40"
      )
    }
  );
}
function parseMinMaxWidth(width) {
  if (!width) return null;
  const match = /^minmax\(\s*([^,]+?)\s*,\s*([^)]+?)\s*\)$/.exec(width.trim());
  return match ? { min: match[1], max: match[2] } : null;
}
function isFlexUnit(value) {
  return /^[\d.]*fr$/.test(value.trim());
}
function colWidthStyle(col) {
  const parsed = parseMinMaxWidth(col.width);
  if (!parsed) {
    return {
      width: col.width ?? (col.minWidth != null ? `${col.minWidth}px` : void 0),
      minWidth: col.minWidth,
      maxWidth: col.maxWidth
    };
  }
  return {
    width: isFlexUnit(parsed.max) ? void 0 : parsed.max,
    // An explicit numeric `minWidth`/`maxWidth` alongside a `minmax()` string
    // is not a combination any caller uses today; the string wins because it
    // is the more specific of the two.
    minWidth: parsed.min,
    maxWidth: isFlexUnit(parsed.max) ? col.maxWidth : void 0
  };
}
function DataTable({
  columns,
  data,
  isLoading = false,
  skeletonRows = 6,
  emptyTitle = "No data yet",
  emptyDescription,
  pagination = { mode: "client" },
  sorting,
  className,
  rowKey,
  rowCta,
  rowAction,
  rowActionVisibility = "reserved",
  onRowClick,
  density = "default",
  tableLayout = "fixed",
  theadClassName,
  headerStyle = "surface",
  snug = false,
  expandable
}) {
  const [internalSort, setInternalSort] = (0, import_react10.useState)(null);
  const isSortControlled = sorting?.value !== void 0;
  const sortState = isSortControlled ? sorting.value : internalSort;
  const columnByKey = (0, import_react10.useMemo)(() => new Map(columns.map((c) => [c.key, c])), [columns]);
  const sortedData = (0, import_react10.useMemo)(() => {
    if (!sortState) return data;
    const sorter = columnByKey.get(sortState.columnKey)?.sorter;
    if (typeof sorter !== "function") return data;
    const out = data.slice().sort(sorter);
    return sortState.order === "descend" ? out.reverse() : out;
  }, [data, sortState, columnByKey]);
  const [internalPage, setInternalPage] = (0, import_react10.useState)(1);
  const pager = normalizePagination(pagination, sortedData.length, internalPage);
  const paginated = pager.sliceLocally ? sortedData.slice((pager.page - 1) * pager.pageSize, pager.page * pager.pageSize) : sortedData;
  const from = (pager.page - 1) * pager.pageSize;
  const setSort = (next) => {
    if (isSortControlled) sorting.onChange?.(next);
    else {
      setInternalSort(next);
      sorting?.onChange?.(next);
    }
    if (pagination.mode === "client") setInternalPage(1);
  };
  const goToPage = (p) => {
    if (pagination.mode === "page") pagination.onPageChange(p);
    else if (pagination.mode === "client") setInternalPage(p);
  };
  const hasAction = rowAction != null || rowCta != null;
  const actionInFlow = hasAction && rowActionVisibility === "always";
  const actionReserved = hasAction && rowActionVisibility === "reserved" && tableLayout !== "fixed";
  const hasSpacer = tableLayout === "content";
  const [internalExpanded, setInternalExpanded] = (0, import_react10.useState)([]);
  const isExpandControlled = expandable?.expandedKeys !== void 0;
  const expandedKeys = isExpandControlled ? expandable.expandedKeys : internalExpanded;
  const hasExpand = expandable != null;
  const totalColSpan = columns.length + (hasExpand ? 1 : 0) + (hasSpacer ? 1 : 0) + (actionReserved ? 1 : 0) + (hasAction ? 1 : 0);
  const rowExpanded = (row, index) => hasExpand && (expandable.isExpandable?.(row, index) ?? true) && expandedKeys.includes(rowKeys[index]);
  const toggleExpanded = (key, row, index) => {
    const isOpen = expandedKeys.includes(key);
    const next = isOpen ? expandedKeys.filter((k) => k !== key) : [...expandedKeys, key];
    if (isExpandControlled) expandable.onExpandedChange?.(next);
    else setInternalExpanded(next);
    if (!isOpen) expandable.onExpand?.(row, index);
  };
  const seenKeys = /* @__PURE__ */ new Map();
  const rowKeys = paginated.map((row) => {
    const base = rowKey(row);
    const seen = seenKeys.get(base) ?? 0;
    seenKeys.set(base, seen + 1);
    return seen === 0 ? base : `${base}__${seen}`;
  });
  const isEmpty = !isLoading && paginated.length === 0;
  const comfortable = density === "comfortable";
  const compact = density === "compact";
  const compactCellPad = compact ? snug ? "pl-1.5 pr-2.5 py-2.5" : "px-3 py-2.5" : "px-4 py-3.5";
  const cellPad = comfortable ? "px-5 py-4" : compactCellPad;
  const headPad = comfortable ? "px-5 py-4" : compactCellPad;
  const leadCellPad = comfortable ? "pl-[1.6rem] pr-5 py-4" : compact ? snug ? "pl-[1.6rem] pr-2.5 py-2.5" : "pl-[1.6rem] pr-3 py-2.5" : "pl-[1.6rem] pr-4 py-3.5";
  const padFor = (pad3, index) => index === 0 && !hasExpand ? leadCellPad : pad3;
  const footerPad = comfortable ? "px-5 py-4" : compact ? "px-4 py-2.5" : "px-4 py-3.5";
  const headText = comfortable ? "text-[12px] font-medium text-muted-foreground tracking-normal" : compact ? "text-[11px] font-semibold text-muted-foreground" : "text-[11px] font-semibold text-foreground/75 dark:text-foreground/85";
  const cellPadLeft = comfortable ? 20 : compact ? snug ? 6 : 12 : 16;
  const expandIndent = 40 + cellPadLeft;
  const expandGuideLeft = cellPadLeft + 10;
  const actionGutter = comfortable ? 20 : compact ? 12 : 16;
  const ROW_CLICK_IGNORE = 'button, a, input, select, textarea, label, [role="button"], [role="link"], [role="checkbox"], [role="menuitem"], [role="menu"], [role="dialog"], [data-row-click-ignore]';
  const scrollRef = (0, import_react10.useRef)(null);
  const [edge, setEdge] = (0, import_react10.useState)({ start: false, end: false, height: 0 });
  const syncEdges = (0, import_react10.useCallback)(() => {
    const el = scrollRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    const start = el.scrollLeft > 1;
    const end = max > 1 && el.scrollLeft < max - 1;
    const height = el.clientHeight;
    setEdge(
      (prev) => prev.start === start && prev.end === end && prev.height === height ? prev : { start, end, height }
    );
  }, []);
  (0, import_react10.useEffect)(() => {
    const el = scrollRef.current;
    const raf = requestAnimationFrame(syncEdges);
    if (!el || typeof ResizeObserver === "undefined") {
      window.addEventListener("resize", syncEdges);
      return () => {
        cancelAnimationFrame(raf);
        window.removeEventListener("resize", syncEdges);
      };
    }
    const observer = new ResizeObserver(syncEdges);
    observer.observe(el);
    const table = el.querySelector("table");
    if (table) observer.observe(table);
    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
    };
  }, [syncEdges, columns.length, paginated.length]);
  const isRowClickTarget = (target, rowEl) => {
    if (!(target instanceof Element)) return false;
    const selection = window.getSelection();
    if (selection && !selection.isCollapsed && selection.toString().trim()) return false;
    if (!rowEl.contains(target)) return false;
    const interactive = target.closest(ROW_CLICK_IGNORE);
    return !(interactive && rowEl.contains(interactive));
  };
  const reservedActionCell = (row, i) => (
    // `w-px`: the automatic layout gives a 1px-wide column its content width
    // and no more, so it never soaks up spare width the way auto columns do.
    /* @__PURE__ */ (0, import_jsx_runtime54.jsx)("td", { className: "w-px p-0 align-middle", "aria-hidden": true, children: /* @__PURE__ */ (0, import_jsx_runtime54.jsx)(
      "span",
      {
        className: "invisible flex items-center whitespace-nowrap",
        style: { paddingLeft: cellPadLeft, paddingRight: actionGutter },
        children: rowAction != null ? typeof rowAction === "function" ? rowAction(row, i) : rowAction : /* @__PURE__ */ (0, import_jsx_runtime54.jsx)(
          "span",
          {
            className: cn(
              "inline-flex items-center font-medium rounded-lg border whitespace-nowrap",
              compact ? "px-2.5 py-1 text-[11px]" : "px-3 py-1.5 text-[12px]"
            ),
            children: rowCta?.label
          }
        )
      }
    ) })
  );
  return /* @__PURE__ */ (0, import_jsx_runtime54.jsxs)(
    "div",
    {
      className: cn(
        "bg-card text-card-foreground rounded-xl overflow-hidden border border-border",
        className
      ),
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime54.jsxs)(
          "div",
          {
            ref: scrollRef,
            onScroll: syncEdges,
            "data-scrolled-start": edge.start ? "true" : "false",
            "data-scrolled-end": edge.end ? "true" : "false",
            className: cn(
              /*
                `relative` makes this the containing block for every absolutely
                positioned descendant. Without it, an `sr-only` span in a cell (the
                full value behind an elided id, a hidden label) is positioned
                against an ancestor *outside* this scroll box, so it is not clipped
                by it. When DataTableCard caps the body height and the rows run
                past the cap, those spans sit far below the visible rows and
                stretch the page's own scroll area, leaving blank space under the
                card. Sticky cells already contained theirs; ordinary cells did not.
              */
              "group/table-scroll relative overflow-x-auto",
              "[&::-webkit-scrollbar]:h-[4px] [&::-webkit-scrollbar-track]:bg-transparent",
              "[&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-transparent",
              "hover:[&::-webkit-scrollbar-thumb]:bg-border dark:hover:[&::-webkit-scrollbar-thumb]:bg-muted-foreground/35"
            ),
            style: { scrollbarWidth: "thin", scrollbarColor: "var(--border) transparent" },
            children: [
              (edge.start || edge.end) && /* @__PURE__ */ (0, import_jsx_runtime54.jsxs)("div", { "aria-hidden": true, className: "pointer-events-none sticky top-0 left-0 z-[21] h-0 w-full", children: [
                /* @__PURE__ */ (0, import_jsx_runtime54.jsx)(
                  "div",
                  {
                    className: cn(
                      "absolute top-0 left-0 w-3 bg-gradient-to-r from-foreground/[0.08] to-transparent transition-opacity duration-150",
                      edge.start ? "opacity-100" : "opacity-0"
                    ),
                    style: { height: edge.height }
                  }
                ),
                /* @__PURE__ */ (0, import_jsx_runtime54.jsx)(
                  "div",
                  {
                    className: cn(
                      "absolute top-0 right-0 w-3 bg-gradient-to-l from-foreground/[0.08] to-transparent transition-opacity duration-150",
                      edge.end ? "opacity-100" : "opacity-0"
                    ),
                    style: { height: edge.height }
                  }
                )
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime54.jsxs)(
                "table",
                {
                  className: cn(tableLayout === "auto" && "min-w-[920px]"),
                  style: {
                    // `content` uses the automatic algorithm but stays 100% wide; a
                    // greedy spacer column (below) soaks up the slack so the data
                    // columns collapse to their content width while the table fills.
                    tableLayout: tableLayout === "fixed" ? "fixed" : "auto",
                    width: "100%"
                  },
                  children: [
                    tableLayout === "fixed" && !isEmpty && /* @__PURE__ */ (0, import_jsx_runtime54.jsxs)("colgroup", { children: [
                      hasExpand ? /* @__PURE__ */ (0, import_jsx_runtime54.jsx)("col", { style: { width: 40 } }) : null,
                      columns.map((col) => /* @__PURE__ */ (0, import_jsx_runtime54.jsx)("col", { style: colWidthStyle(col) }, col.key)),
                      hasAction ? /* @__PURE__ */ (0, import_jsx_runtime54.jsx)("col", { style: actionInFlow ? void 0 : { width: 0 } }) : null
                    ] }),
                    /* @__PURE__ */ (0, import_jsx_runtime54.jsx)(
                      "thead",
                      {
                        className: cn(
                          headerStyle === "surface" && "bg-muted/35",
                          headerStyle === "minimal" && "bg-transparent",
                          theadClassName
                        ),
                        children: /* @__PURE__ */ (0, import_jsx_runtime54.jsxs)(
                          "tr",
                          {
                            className: cn(
                              "border-b",
                              headerStyle === "surface" ? "border-border" : "border-border/70"
                            ),
                            children: [
                              hasExpand ? /* @__PURE__ */ (0, import_jsx_runtime54.jsx)("th", { className: cn(headPad, "w-10 p-0"), "aria-hidden": true }) : null,
                              columns.map((col, colIndex) => {
                                const sortable = col.sorter != null && col.sorter !== false;
                                const activeOrder = sortState?.columnKey === col.key ? sortState.order : null;
                                const align = col.align === "right" ? "text-right" : col.align === "center" ? "text-center" : "text-left";
                                return /* @__PURE__ */ (0, import_jsx_runtime54.jsx)(
                                  "th",
                                  {
                                    style: col.cellStyle,
                                    "aria-sort": !sortable ? void 0 : activeOrder === "ascend" ? "ascending" : activeOrder === "descend" ? "descending" : "none",
                                    className: cn(
                                      padFor(headPad, colIndex),
                                      headText,
                                      "whitespace-nowrap align-middle",
                                      align,
                                      // Width hints live in `cellClassName`; see `isEmpty`.
                                      !isEmpty && col.cellClassName
                                    ),
                                    children: sortable ? /* @__PURE__ */ (0, import_jsx_runtime54.jsxs)(
                                      "button",
                                      {
                                        type: "button",
                                        onClick: () => setSort(
                                          nextSortOrder(
                                            sortState,
                                            col.key,
                                            col.sortDirections ?? ["ascend", "descend"]
                                          )
                                        ),
                                        className: cn(
                                          // Inherits the header's own type styling rather than
                                          // restating it, so a sortable header is visually
                                          // identical to a plain one apart from the glyph.
                                          //
                                          // Deliberately NOT truncating: a plain header does
                                          // not, so a sortable one that did would ellipsise
                                          // names the column beside it shows in full.
                                          // A bare <button>, so Preflight's `font: inherit`
                                          // already hands it the header's own type. The
                                          // `text-[inherit]` that used to be here did nothing
                                          // for size — Tailwind reads `text-[<non-length>]` as
                                          // a colour — and only looked like it worked because
                                          // nothing here sets a competing font-size.
                                          "-mx-1 inline-flex items-center whitespace-nowrap rounded px-1 py-0.5 transition-colors",
                                          "hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                                          activeOrder && "text-foreground",
                                          // The glyph follows the text, so on a right-aligned
                                          // column it has to lead instead — otherwise it sits
                                          // between the label and the numbers it describes.
                                          col.align === "right" && "flex-row-reverse [&>svg]:ml-0 [&>svg]:mr-1.5"
                                        ),
                                        children: [
                                          col.header,
                                          /* @__PURE__ */ (0, import_jsx_runtime54.jsx)(SortIndicator, { order: activeOrder })
                                        ]
                                      }
                                    ) : col.header
                                  },
                                  col.key
                                );
                              }),
                              hasSpacer ? /* @__PURE__ */ (0, import_jsx_runtime54.jsx)("th", { className: "w-full p-0", "aria-hidden": true }) : null,
                              actionReserved ? /* @__PURE__ */ (0, import_jsx_runtime54.jsx)("th", { className: "w-px p-0", "aria-hidden": true }) : null,
                              hasAction ? /* @__PURE__ */ (0, import_jsx_runtime54.jsx)("th", { className: cn("sticky right-0 z-[1] p-0", !actionInFlow && "w-0"), "aria-hidden": true }) : null
                            ]
                          }
                        )
                      }
                    ),
                    /* @__PURE__ */ (0, import_jsx_runtime54.jsx)("tbody", { children: isLoading ? (
                      // The placeholder row mirrors the real row's cells exactly: one
                      // per column, carrying that column's own width, alignment and
                      // sticky classes, plus the same expand / spacer / action cells.
                      //
                      // It used to be a generic `TableRowSkeleton` with a cell count
                      // and nothing else. With `tableLayout="content"` the real row
                      // also carries a greedy spacer cell, so the skeleton was one cell
                      // short: the last shimmer stretched across the spacer's slot and
                      // the placeholder columns stopped lining up with the headers
                      // above them — which reads as a column missing while loading.
                      Array.from({ length: skeletonRows }).map((_, r) => /* @__PURE__ */ (0, import_jsx_runtime54.jsxs)(
                        "tr",
                        {
                          className: cn(
                            "border-b border-border/60",
                            comfortable && "min-h-[56px]",
                            compact && "min-h-[44px]"
                          ),
                          children: [
                            hasExpand ? /* @__PURE__ */ (0, import_jsx_runtime54.jsx)("td", { className: cn(cellPad, "w-10") }) : null,
                            columns.map((col, c) => /* @__PURE__ */ (0, import_jsx_runtime54.jsx)(
                              "td",
                              {
                                style: col.cellStyle,
                                className: cn(
                                  padFor(cellPad, c),
                                  "align-middle overflow-hidden",
                                  col.align === "right" ? "text-right" : col.align === "center" ? "text-center" : "text-left",
                                  col.cellClassName
                                ),
                                children: /* @__PURE__ */ (0, import_jsx_runtime54.jsx)(
                                  Shimmer,
                                  {
                                    className: cn(
                                      "inline-block h-3.5 max-w-full",
                                      c === 0 ? "w-20" : c === columns.length - 1 ? "w-14" : "w-28"
                                    )
                                  }
                                )
                              },
                              col.key
                            )),
                            hasSpacer ? /* @__PURE__ */ (0, import_jsx_runtime54.jsx)("td", { className: "p-0", "aria-hidden": true }) : null,
                            actionReserved ? /* @__PURE__ */ (0, import_jsx_runtime54.jsx)("td", { className: "w-px p-0", "aria-hidden": true }) : null,
                            hasAction ? /* @__PURE__ */ (0, import_jsx_runtime54.jsx)("td", { className: cn("sticky right-0 z-[1] p-0", !actionInFlow && "w-0"), "aria-hidden": true }) : null
                          ]
                        },
                        r
                      ))
                    ) : paginated.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime54.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime54.jsx)("td", { colSpan: totalColSpan, children: /* @__PURE__ */ (0, import_jsx_runtime54.jsx)(EmptyState, { title: emptyTitle, description: emptyDescription }) }) }) : paginated.flatMap((row, i) => [
                      /* @__PURE__ */ (0, import_jsx_runtime54.jsxs)(
                        "tr",
                        {
                          className: cn(
                            "group transition-colors duration-150 border-b border-border/60 last:border-b-0",
                            comfortable && "min-h-[56px]",
                            compact && "min-h-[44px]",
                            "hover:bg-muted/40 dark:hover:bg-muted/25",
                            hasAction && "hover:shadow-[0_1px_0_rgba(0,0,0,0.04)] dark:hover:shadow-none",
                            // Clickable rows read as clickable, and show a focus ring
                            // when reached by keyboard. `focus-visible` only, so a
                            // mouse click does not leave a ring behind on the row.
                            onRowClick && "cursor-pointer focus-visible:outline-none focus-visible:bg-muted/40 dark:focus-visible:bg-muted/25",
                            // An open row takes its panel's background and drops the
                            // divider beneath it, so the row and its detail read as one
                            // block. Hover is pinned to the same value, or moving the
                            // mouse over an open row would make it flicker away from
                            // the panel it belongs to.
                            rowExpanded(row, i) && "border-b-0 bg-muted/40 hover:bg-muted/40 dark:bg-muted/25 dark:hover:bg-muted/25"
                          ),
                          tabIndex: onRowClick ? 0 : void 0,
                          onClick: onRowClick ? (e) => {
                            if (!isRowClickTarget(e.target, e.currentTarget)) return;
                            onRowClick(row, i);
                          } : void 0,
                          onKeyDown: onRowClick ? (e) => {
                            if (e.key !== "Enter" && e.key !== " ") return;
                            if (e.target !== e.currentTarget) return;
                            e.preventDefault();
                            onRowClick(row, i);
                          } : void 0,
                          children: [
                            hasExpand ? /* @__PURE__ */ (0, import_jsx_runtime54.jsx)("td", { className: cn(cellPad, "w-10 align-middle"), children: expandable.isExpandable?.(row, i) ?? true ? /* @__PURE__ */ (0, import_jsx_runtime54.jsx)(
                              "button",
                              {
                                type: "button",
                                "aria-expanded": rowExpanded(row, i),
                                "aria-label": expandable.toggleLabel ?? "Toggle row details",
                                onClick: () => toggleExpanded(rowKeys[i], row, i),
                                className: "inline-flex h-5 w-5 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                                children: /* @__PURE__ */ (0, import_jsx_runtime54.jsx)(
                                  import_lucide_react27.ChevronDown,
                                  {
                                    className: cn(
                                      "h-3.5 w-3.5 transition-transform duration-150",
                                      rowExpanded(row, i) && "rotate-180"
                                    )
                                  }
                                )
                              }
                            ) : null }) : null,
                            columns.map((col, colIndex) => /* @__PURE__ */ (0, import_jsx_runtime54.jsx)(
                              "td",
                              {
                                style: col.cellStyle,
                                className: cn(
                                  padFor(cellPad, colIndex),
                                  "align-middle",
                                  comfortable ? cn(
                                    "text-[13px] leading-snug",
                                    !col.wrap && "whitespace-nowrap"
                                  ) : compact ? cn(
                                    "text-[13px] leading-tight",
                                    !col.wrap && "whitespace-nowrap",
                                    "overflow-hidden"
                                  ) : "whitespace-nowrap overflow-hidden",
                                  col.align === "right" ? "text-right" : col.align === "center" ? "text-center" : "text-left",
                                  col.cellClassName
                                ),
                                children: col.render(row, i)
                              },
                              col.key
                            )),
                            hasSpacer ? /* @__PURE__ */ (0, import_jsx_runtime54.jsx)("td", { className: "p-0", "aria-hidden": true }) : null,
                            actionReserved ? reservedActionCell(row, i) : null,
                            actionInFlow ? (
                              // Always shown: a real cell sized to the action, pinned to
                              // the right edge, so the table lays its columns out beside
                              // it and nothing sits underneath. Opaque in the row's own
                              // colour (the hover tint pre-blended onto the card, as the
                              // sticky cells use) so cells scrolled beneath it never show
                              // through. The fade off its left edge shows only while
                              // there is more table to the right (`scrolled-end`), which
                              // is when cells pass under it.
                              /* @__PURE__ */ (0, import_jsx_runtime54.jsx)(
                                "td",
                                {
                                  className: "sticky right-0 z-[2] p-0 pl-3 align-middle bg-(--row-action-bg) [--row-action-bg:var(--card)] group-hover:[--row-action-bg:color-mix(in_oklab,var(--muted)_40%,var(--card))] dark:group-hover:[--row-action-bg:color-mix(in_oklab,var(--muted)_25%,var(--card))] before:pointer-events-none before:absolute before:inset-y-0 before:right-full before:w-6 before:bg-[linear-gradient(to_left,var(--row-action-bg),transparent)] before:opacity-0 before:transition-opacity before:duration-200 group-data-[scrolled-end=true]/table-scroll:before:opacity-100",
                                  style: { paddingRight: actionGutter },
                                  children: /* @__PURE__ */ (0, import_jsx_runtime54.jsx)("span", { className: "flex items-center justify-end whitespace-nowrap", children: rowAction != null ? typeof rowAction === "function" ? rowAction(row, i) : rowAction : /* @__PURE__ */ (0, import_jsx_runtime54.jsx)(
                                    "button",
                                    {
                                      type: "button",
                                      onClick: () => rowCta?.onClick?.(row),
                                      className: cn(
                                        "inline-flex items-center font-medium text-foreground bg-card rounded-lg border border-border hover:border-muted-foreground/50 whitespace-nowrap",
                                        elevation.control,
                                        compact ? "px-2.5 py-1 text-[11px]" : "px-3 py-1.5 text-[12px]"
                                      ),
                                      children: rowCta?.label
                                    }
                                  ) })
                                }
                              )
                            ) : hasAction ? (
                              // Zero-width sticky cell pinned to the right edge of the
                              // viewport. Its children are positioned absolutely so they
                              // float over the row (out of the 0-width cell) — the action
                              // stays in view while scrolling and nothing trails the last
                              // data column. Everything is revealed on hover only.
                              /* @__PURE__ */ (0, import_jsx_runtime54.jsx)("td", { className: "sticky right-0 z-[1] w-0 p-0 align-middle", children: /* @__PURE__ */ (0, import_jsx_runtime54.jsx)(
                                "span",
                                {
                                  className: "pointer-events-none absolute inset-y-0 right-0 z-[1] flex items-center pl-8 opacity-0 transition-opacity duration-150 [--row-action-bg:var(--card)] group-hover:opacity-100 group-hover:[--row-action-bg:color-mix(in_oklab,var(--muted)_40%,var(--card))] group-has-[:focus-visible]:opacity-100 has-[[data-state=open]]:opacity-100 dark:group-hover:[--row-action-bg:color-mix(in_oklab,var(--muted)_25%,var(--card))]",
                                  style: {
                                    paddingRight: actionGutter,
                                    backgroundImage: "linear-gradient(to right, transparent, var(--row-action-bg) 2rem)"
                                  },
                                  children: /* @__PURE__ */ (0, import_jsx_runtime54.jsx)("span", { className: "pointer-events-auto inline-flex items-center", children: rowAction != null ? typeof rowAction === "function" ? rowAction(row, i) : rowAction : /* @__PURE__ */ (0, import_jsx_runtime54.jsx)(
                                    "button",
                                    {
                                      type: "button",
                                      onClick: () => rowCta?.onClick?.(row),
                                      className: cn(
                                        "inline-flex items-center font-medium text-foreground bg-card rounded-lg border border-border hover:border-muted-foreground/50 whitespace-nowrap",
                                        elevation.control,
                                        compact ? "px-2.5 py-1 text-[11px]" : "px-3 py-1.5 text-[12px]"
                                      ),
                                      children: rowCta?.label
                                    }
                                  ) })
                                }
                              ) })
                            ) : null
                          ]
                        },
                        rowKeys[i]
                      ),
                      // The panel spans every column, including the toggle, spacer and
                      // action cells, so it reads as one band under its row rather
                      // than as a cell inside the grid.
                      rowExpanded(row, i) ? /* @__PURE__ */ (0, import_jsx_runtime54.jsx)(
                        "tr",
                        {
                          className: "border-b border-border/60 bg-muted/40 last:border-b-0 dark:bg-muted/25",
                          children: /* @__PURE__ */ (0, import_jsx_runtime54.jsx)("td", { colSpan: totalColSpan, className: "p-0 align-top", children: /* @__PURE__ */ (0, import_jsx_runtime54.jsxs)(
                            "div",
                            {
                              className: "relative",
                              style: { paddingLeft: expandIndent, paddingRight: cellPadLeft },
                              children: [
                                /* @__PURE__ */ (0, import_jsx_runtime54.jsx)(
                                  "span",
                                  {
                                    "aria-hidden": true,
                                    className: "absolute top-0 bottom-4 w-px bg-border",
                                    style: { left: expandGuideLeft }
                                  }
                                ),
                                expandable.render(row, i)
                              ]
                            }
                          ) })
                        },
                        `${rowKeys[i]}__panel`
                      ) : null
                    ]) })
                  ]
                }
              )
            ]
          }
        ),
        pager.showFooter && !isLoading && paginated.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime54.jsx)(
          DataTableFooter,
          {
            pad: footerPad,
            summary: pager.summary,
            countLabels: pager.countLabels,
            leading: pager.leading,
            pageSizeOptions: pager.pageSizeOptions,
            pageSize: pager.pageSize,
            onPageSizeChange: pager.onPageSizeChange,
            from,
            rowCount: paginated.length,
            total: pager.total,
            page: pager.page,
            totalPages: pager.totalPages,
            hasNext: pager.hasNext,
            hasPrev: pager.hasPrev,
            onNext: pager.onNext,
            onPrev: pager.onPrev,
            onPageChange: goToPage
          }
        )
      ]
    }
  );
}
var PAGE_BUTTON = "w-7 h-7 rounded-md flex items-center justify-center text-[12px] font-medium tabular-nums transition-colors";
var PAGE_BUTTON_IDLE = "text-muted-foreground hover:text-foreground hover:bg-muted disabled:opacity-30 disabled:cursor-not-allowed";
var PAGE_BUTTON_ACTIVE = `bg-primary text-primary-foreground ${elevation.control}`;
function DataTableFooter({
  pad: pad3,
  summary,
  countLabels,
  leading,
  pageSizeOptions,
  pageSize,
  onPageSizeChange,
  from,
  rowCount,
  total,
  page,
  totalPages,
  hasNext,
  hasPrev,
  onNext,
  onPrev,
  onPageChange
}) {
  const isCursor = totalPages === void 0;
  const pageCount = totalPages ?? 0;
  const showPager = isCursor ? !!hasPrev || !!hasNext : pageCount > 1;
  const showRowsPerPage = !!pageSizeOptions?.length && !!onPageSizeChange;
  const start = from + 1;
  const end = total !== void 0 ? Math.min(from + pageSize, total) : from + rowCount;
  const pages = isCursor ? [...hasPrev ? [page - 1] : [], page, ...hasNext ? [page + 1] : []] : getPageRange(page, pageCount);
  const goPrev = () => isCursor ? onPrev?.() : onPageChange(Math.max(1, page - 1));
  const goNext = () => isCursor ? onNext?.() : onPageChange(Math.min(pageCount, page + 1));
  const showPrev = isCursor ? !!hasPrev : true;
  const showNext = isCursor ? !!hasNext : true;
  const prevDisabled = isCursor ? false : page === 1;
  const nextDisabled = isCursor ? false : page === pageCount;
  const goToNumber = (p) => {
    if (!isCursor) return onPageChange(p);
    if (p === page - 1) onPrev?.();
    else if (p === page + 1) onNext?.();
  };
  return /* @__PURE__ */ (0, import_jsx_runtime54.jsxs)(
    "div",
    {
      className: cn(
        "flex items-center gap-4 flex-wrap border-t border-border",
        pad3,
        summary === "none" && !showRowsPerPage && !leading ? "justify-end" : "justify-between"
      ),
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime54.jsxs)("div", { className: "flex items-center gap-3", children: [
          leading,
          showRowsPerPage ? /* @__PURE__ */ (0, import_jsx_runtime54.jsxs)("div", { className: "flex items-center gap-2 text-[12px] text-muted-foreground", children: [
            /* @__PURE__ */ (0, import_jsx_runtime54.jsx)("span", { children: "Rows per page" }),
            /* @__PURE__ */ (0, import_jsx_runtime54.jsxs)(
              Select,
              {
                value: String(pageSize),
                onValueChange: (v) => onPageSizeChange(Number(v)),
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime54.jsx)(SelectTrigger, { size: "sm", "aria-label": "Rows per page", children: /* @__PURE__ */ (0, import_jsx_runtime54.jsx)(SelectValue, {}) }),
                  /* @__PURE__ */ (0, import_jsx_runtime54.jsx)(SelectContent, { children: pageSizeOptions.map((n) => /* @__PURE__ */ (0, import_jsx_runtime54.jsx)(SelectItem, { value: String(n), children: n }, n)) })
                ]
              }
            )
          ] }) : null,
          summary === "count" && total !== void 0 ? /* @__PURE__ */ (0, import_jsx_runtime54.jsxs)("span", { className: "text-[12px] text-muted-foreground tabular-nums", children: [
            /* @__PURE__ */ (0, import_jsx_runtime54.jsx)("span", { className: "font-medium text-foreground", children: total.toLocaleString() }),
            " ",
            total === 1 ? countLabels.singular : countLabels.plural
          ] }) : summary === "range" ? /* @__PURE__ */ (0, import_jsx_runtime54.jsxs)("span", { className: "text-[12px] text-muted-foreground tabular-nums", children: [
            "Showing",
            " ",
            /* @__PURE__ */ (0, import_jsx_runtime54.jsxs)("span", { className: "text-foreground font-medium", children: [
              Math.min(start, total ?? start),
              "\u2013",
              end
            ] }),
            total !== void 0 ? /* @__PURE__ */ (0, import_jsx_runtime54.jsxs)(import_jsx_runtime54.Fragment, { children: [
              " ",
              "of",
              " ",
              /* @__PURE__ */ (0, import_jsx_runtime54.jsx)("span", { className: "text-foreground font-medium", children: total.toLocaleString() }),
              " ",
              total !== 1 ? "results" : "result"
            ] }) : null
          ] }) : null
        ] }),
        showPager && /* @__PURE__ */ (0, import_jsx_runtime54.jsxs)("div", { className: "flex items-center gap-1", children: [
          showPrev ? /* @__PURE__ */ (0, import_jsx_runtime54.jsx)(
            "button",
            {
              type: "button",
              "aria-label": "Previous page",
              onClick: goPrev,
              disabled: prevDisabled,
              className: cn(PAGE_BUTTON, PAGE_BUTTON_IDLE),
              children: /* @__PURE__ */ (0, import_jsx_runtime54.jsx)(import_lucide_react27.ChevronLeft, { className: "w-3.5 h-3.5" })
            }
          ) : null,
          pages.map(
            (p, idx) => p === "\u2026" ? /* @__PURE__ */ (0, import_jsx_runtime54.jsx)(
              "span",
              {
                className: "w-7 h-7 flex items-center justify-center text-[12px] text-muted-foreground select-none",
                children: "\u2026"
              },
              `ellipsis-${idx}`
            ) : /* @__PURE__ */ (0, import_jsx_runtime54.jsx)(
              "button",
              {
                type: "button",
                "aria-current": p === page ? "page" : void 0,
                onClick: () => goToNumber(p),
                className: cn(PAGE_BUTTON, p === page ? PAGE_BUTTON_ACTIVE : PAGE_BUTTON_IDLE),
                children: p
              },
              p
            )
          ),
          showNext ? /* @__PURE__ */ (0, import_jsx_runtime54.jsx)(
            "button",
            {
              type: "button",
              "aria-label": "Next page",
              onClick: goNext,
              disabled: nextDisabled,
              className: cn(PAGE_BUTTON, PAGE_BUTTON_IDLE),
              children: /* @__PURE__ */ (0, import_jsx_runtime54.jsx)(import_lucide_react27.ChevronRight, { className: "w-3.5 h-3.5" })
            }
          ) : null
        ] })
      ]
    }
  );
}
function frozenColumn({
  left,
  right,
  isLast = false
}) {
  const toRight = right !== void 0;
  const boundary = toRight ? [
    "after:pointer-events-none after:absolute after:inset-y-0 after:left-0 after:w-px after:bg-border",
    "before:pointer-events-none before:absolute before:inset-y-0 before:left-0 before:w-1",
    "before:opacity-0 before:transition-opacity before:duration-200",
    "before:bg-[linear-gradient(to_right,rgb(0_0_0/0.07),transparent)]",
    "dark:before:bg-[linear-gradient(to_right,rgb(0_0_0/0.35),transparent)]",
    "group-data-[scrolled-end=true]/table-scroll:before:opacity-100"
  ] : [
    "after:pointer-events-none after:absolute after:inset-y-0 after:right-0 after:w-px after:bg-border",
    "before:pointer-events-none before:absolute before:inset-y-0 before:right-0 before:w-1",
    "before:opacity-0 before:transition-opacity before:duration-200",
    "before:bg-[linear-gradient(to_left,rgb(0_0_0/0.07),transparent)]",
    "dark:before:bg-[linear-gradient(to_left,rgb(0_0_0/0.35),transparent)]",
    "group-data-[scrolled-start=true]/table-scroll:before:opacity-100"
  ];
  return {
    cellStyle: toRight ? { right } : { left: left ?? 0 },
    cellClassName: cn(
      "sticky z-10 bg-card",
      // Follow the row's own hover rather than sitting at a fixed tint: the
      // frozen cells are part of the row, and a row that highlights in two
      // shades reads as two rows. Mixed to an opaque colour, never an alpha —
      // a translucent pinned cell lets the rows scrolling beneath show through.
      "group-hover:bg-[color-mix(in_oklab,var(--muted)_40%,var(--card))]",
      "dark:group-hover:bg-[color-mix(in_oklab,var(--muted)_25%,var(--card))]",
      isLast && boundary
    )
  };
}

// src/data-table-card.tsx
var import_jsx_runtime55 = require("react/jsx-runtime");
function DataTableCard({
  columns,
  data,
  rowKey,
  isLoading,
  title,
  description,
  actions,
  tabs,
  toolbar,
  footer,
  emptyTitle,
  emptyDescription,
  emptyState,
  errorState,
  pagination,
  sorting,
  rowAction,
  rowActionVisibility,
  onRowClick,
  tableLayout = "content",
  expandable,
  density = "compact",
  skeletonRows = 8,
  maxBodyHeight = "calc(100vh - 260px)",
  className
}) {
  const capped = maxBodyHeight !== "none";
  const showEmptyState = !!emptyState && !isLoading && data.length === 0;
  return /* @__PURE__ */ (0, import_jsx_runtime55.jsxs)(
    "div",
    {
      className: cn("overflow-hidden rounded-xl border border-border bg-card", className),
      style: capped ? { ["--dtc-max-body"]: maxBodyHeight } : void 0,
      children: [
        title && /* @__PURE__ */ (0, import_jsx_runtime55.jsxs)("div", { className: "flex flex-wrap items-start justify-between gap-3 border-b border-border px-4 py-3.5", children: [
          /* @__PURE__ */ (0, import_jsx_runtime55.jsxs)("div", { className: "min-w-0", children: [
            /* @__PURE__ */ (0, import_jsx_runtime55.jsx)("h2", { className: "text-sm font-semibold text-foreground", children: title }),
            description && /* @__PURE__ */ (0, import_jsx_runtime55.jsx)("p", { className: "mt-0.5 text-xs text-muted-foreground", children: description })
          ] }),
          actions && /* @__PURE__ */ (0, import_jsx_runtime55.jsx)("div", { className: "flex shrink-0 items-center gap-2", children: actions })
        ] }),
        tabs && /* @__PURE__ */ (0, import_jsx_runtime55.jsx)("div", { className: "border-b border-border px-4 pt-3", children: tabs }),
        toolbar && /* @__PURE__ */ (0, import_jsx_runtime55.jsx)("div", { className: "border-b border-border px-4 py-3", children: toolbar }),
        errorState,
        !errorState && showEmptyState && emptyState,
        /* @__PURE__ */ (0, import_jsx_runtime55.jsx)(
          DataTable,
          {
            className: cn(
              (showEmptyState || errorState) && "hidden",
              // The card already draws the border and radius; a second set inside
              // it would read as a table nested in a card.
              "rounded-none border-0",
              footer && "[&>.border-t]:hidden",
              // Cap the scroll container so the body scrolls internally while the
              // toolbar and footer stay fixed. The cap comes from an inline custom
              // property rather than a class, so a caller's `className` override
              // cannot depend on class-merge order.
              capped && "[&>div:first-child]:max-h-[var(--dtc-max-body)] [&>div:first-child]:overflow-y-auto"
            ),
            theadClassName: capped ? "sticky top-0 z-20 [&_th]:bg-card" : void 0,
            tableLayout,
            columns,
            data,
            isLoading,
            rowKey,
            skeletonRows,
            density,
            pagination,
            sorting,
            rowAction,
            rowActionVisibility,
            onRowClick,
            emptyTitle,
            emptyDescription,
            expandable
          }
        ),
        footer && /* @__PURE__ */ (0, import_jsx_runtime55.jsx)("div", { className: "flex flex-wrap items-center justify-between gap-3 border-t border-border px-4 py-3", children: footer })
      ]
    }
  );
}
function TableToolbarActions({ children }) {
  return /* @__PURE__ */ (0, import_jsx_runtime55.jsx)("div", { className: "ml-auto flex items-center gap-2", children });
}

// src/data-card-list.tsx
var import_react11 = require("react");
var import_lucide_react28 = require("lucide-react");
var import_jsx_runtime56 = require("react/jsx-runtime");
function DefaultCardSkeleton() {
  return /* @__PURE__ */ (0, import_jsx_runtime56.jsxs)("div", { className: "rounded-xl border border-border bg-card p-3.5", children: [
    /* @__PURE__ */ (0, import_jsx_runtime56.jsxs)("div", { className: "flex items-center gap-2", children: [
      /* @__PURE__ */ (0, import_jsx_runtime56.jsx)(Shimmer, { className: "h-4 w-40" }),
      /* @__PURE__ */ (0, import_jsx_runtime56.jsx)(Shimmer, { className: "ml-auto h-3.5 w-5", rounded: "sm" })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime56.jsx)(Shimmer, { className: "mt-2 h-3 w-28" }),
    /* @__PURE__ */ (0, import_jsx_runtime56.jsx)(Shimmer, { className: "mt-1.5 h-3 w-44" }),
    /* @__PURE__ */ (0, import_jsx_runtime56.jsx)(Shimmer, { className: "mt-2.5 h-3.5 w-32" })
  ] });
}
function DataCardList({
  rows,
  rowKey,
  renderCard,
  isLoading = false,
  renderSkeleton,
  skeletonCount = 6,
  emptyTitle = "Nothing to show",
  emptyDescription,
  emptyState,
  errorState,
  pagination = { mode: "client" },
  bordered = true,
  className
}) {
  const [internalPage, setInternalPage] = (0, import_react11.useState)(1);
  const pager = normalizePagination(pagination, rows.length, internalPage);
  const page = pager.sliceLocally ? rows.slice((pager.page - 1) * pager.pageSize, pager.page * pager.pageSize) : rows;
  const isCursor = pager.totalPages === void 0;
  const hasPrev = isCursor ? !!pager.hasPrev : pager.page > 1;
  const hasNext = isCursor ? !!pager.hasNext : pager.page < (pager.totalPages ?? 1);
  const goTo = (p) => pagination.mode === "page" ? pagination.onPageChange(p) : setInternalPage(p);
  const goPrev = () => isCursor ? pager.onPrev?.() : goTo(pager.page - 1);
  const goNext = () => isCursor ? pager.onNext?.() : goTo(pager.page + 1);
  const showPager = !errorState && pager.showFooter && !isLoading && page.length > 0 && (hasPrev || hasNext);
  return /* @__PURE__ */ (0, import_jsx_runtime56.jsxs)(
    "div",
    {
      className: cn(
        "flex flex-col gap-3 p-4",
        bordered && "rounded-xl border border-border bg-card",
        className
      ),
      children: [
        errorState ? errorState : isLoading ? Array.from({ length: skeletonCount }).map(
          (_, i) => renderSkeleton ? /* @__PURE__ */ (0, import_jsx_runtime56.jsx)("div", { children: renderSkeleton(i) }, i) : /* @__PURE__ */ (0, import_jsx_runtime56.jsx)(DefaultCardSkeleton, {}, i)
        ) : page.length === 0 ? emptyState ?? /* @__PURE__ */ (0, import_jsx_runtime56.jsx)(EmptyState, { title: emptyTitle, description: emptyDescription }) : page.map((row, i) => /* @__PURE__ */ (0, import_jsx_runtime56.jsx)("div", { children: renderCard(row, i) }, rowKey(row))),
        showPager && /* @__PURE__ */ (0, import_jsx_runtime56.jsxs)("div", { className: "flex items-center justify-between gap-2 pt-1", children: [
          /* @__PURE__ */ (0, import_jsx_runtime56.jsx)(
            Button,
            {
              type: "button",
              variant: "ghost",
              size: "sm",
              disabled: !hasPrev,
              onClick: goPrev,
              leftIcon: /* @__PURE__ */ (0, import_jsx_runtime56.jsx)(import_lucide_react28.ChevronLeft, { className: "h-3.5 w-3.5" }),
              children: "Prev"
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime56.jsxs)("span", { className: "text-[12px] tabular-nums text-muted-foreground", children: [
            "Page ",
            pager.page,
            pager.totalPages !== void 0 ? ` of ${pager.totalPages}` : ""
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime56.jsx)(
            Button,
            {
              type: "button",
              variant: "ghost",
              size: "sm",
              disabled: !hasNext,
              onClick: goNext,
              rightIcon: /* @__PURE__ */ (0, import_jsx_runtime56.jsx)(import_lucide_react28.ChevronRight, { className: "h-3.5 w-3.5" }),
              children: "Next"
            }
          )
        ] })
      ]
    }
  );
}

// src/copyable-cell.tsx
var import_react12 = require("react");
var import_lucide_react29 = require("lucide-react");
var import_sonner = require("sonner");
var import_jsx_runtime57 = require("react/jsx-runtime");
function CopyableCell({
  value,
  display,
  label = "Value",
  onClick,
  accent = false,
  monospace = false,
  fallback = "\u2014",
  variant = "inline",
  revealOnHover = true,
  showToast = true,
  valueClassName,
  className
}) {
  const [copied, setCopied] = (0, import_react12.useState)(false);
  const timer = (0, import_react12.useRef)(null);
  (0, import_react12.useEffect)(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    []
  );
  if (!value) return /* @__PURE__ */ (0, import_jsx_runtime57.jsx)("span", { className: "text-muted-foreground", children: fallback });
  const copyValue = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      if (showToast) import_sonner.toast.success(`${label} copied`);
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 1500);
    } catch {
    }
  };
  const copy = (e) => {
    e.stopPropagation();
    void copyValue();
  };
  const text = cn(
    "min-w-0 truncate font-medium",
    accent ? "text-primary" : "text-foreground",
    monospace && "font-mono",
    valueClassName
  );
  const elided = display !== void 0 && display !== value;
  const copyHint = copied ? "Copied" : `Copy ${label}`;
  if (variant === "cell") {
    return /* @__PURE__ */ (0, import_jsx_runtime57.jsx)(TooltipProvider, { delayDuration: 200, children: /* @__PURE__ */ (0, import_jsx_runtime57.jsxs)(Tooltip, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime57.jsx)(TooltipTrigger, { asChild: true, children: /* @__PURE__ */ (0, import_jsx_runtime57.jsxs)(
        "div",
        {
          role: "button",
          tabIndex: 0,
          onClick: copy,
          onKeyDown: (e) => {
            if (e.key !== "Enter" && e.key !== " ") return;
            e.preventDefault();
            e.stopPropagation();
            void copyValue();
          },
          "aria-label": copied ? "Copied to clipboard" : `Copy ${value}`,
          className: cn(
            "group/copy flex min-w-0 cursor-pointer items-center gap-1 rounded-md",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/35",
            className
          ),
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime57.jsx)("span", { className: cn(text, "flex-1 group-hover/copy:underline"), children: display ?? value }),
            copied ? /* @__PURE__ */ (0, import_jsx_runtime57.jsx)(import_lucide_react29.Check, { className: "h-3 w-3 shrink-0 text-muted-foreground" }) : /* @__PURE__ */ (0, import_jsx_runtime57.jsx)(
              import_lucide_react29.Copy,
              {
                className: cn(
                  "h-3 w-3 shrink-0 text-muted-foreground",
                  revealOnHover && "opacity-0 transition-opacity group-hover/copy:opacity-100 group-focus-visible/copy:opacity-100 [@media(hover:none)]:opacity-100"
                )
              }
            )
          ]
        }
      ) }),
      /* @__PURE__ */ (0, import_jsx_runtime57.jsx)(TooltipContent, { side: "top", className: "text-xs", children: copied ? "Copied" : "Copy" })
    ] }) });
  }
  const valueNode = onClick ? (
    // A bare <button>, deliberately, where the rest of flux would reach for
    // `Button variant="link"`. That variant sets a fixed size (15px, or 13px at
    // `size="sm"`) rather than inheriting the cell's, and
    // the obvious override — `text-[inherit]` — does not beat it: Tailwind
    // and tailwind-merge read `text-[<non-length>]` as a COLOUR, so the
    // size class survives and the cell renders 2px larger than every other
    // cell in the row. Preflight already gives a bare button `font: inherit`,
    // so this simply inherits the cell's size at whatever density the table
    // is using, which is what a cell should do.
    /* @__PURE__ */ (0, import_jsx_runtime57.jsx)(
      "button",
      {
        type: "button",
        onClick,
        title: elided ? void 0 : value,
        "aria-label": elided ? value : void 0,
        className: cn(
          "cursor-pointer bg-transparent p-0 text-left underline-offset-4",
          "hover:underline focus-visible:underline focus-visible:outline-none",
          text
        ),
        children: display ?? value
      }
    )
  ) : /* @__PURE__ */ (0, import_jsx_runtime57.jsx)(
    "span",
    {
      className: text,
      title: elided ? void 0 : value,
      "aria-hidden": elided || void 0,
      children: display ?? value
    }
  );
  return /* @__PURE__ */ (0, import_jsx_runtime57.jsxs)("div", { className: cn("group/copy flex min-w-0 items-center gap-1", className), children: [
    elided ? /* @__PURE__ */ (0, import_jsx_runtime57.jsx)(TooltipProvider, { delayDuration: 200, children: /* @__PURE__ */ (0, import_jsx_runtime57.jsxs)(Tooltip, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime57.jsx)(TooltipTrigger, { asChild: true, children: valueNode }),
      /* @__PURE__ */ (0, import_jsx_runtime57.jsx)(TooltipContent, { side: "top", className: "text-xs", children: value })
    ] }) }) : valueNode,
    elided && !onClick && /* @__PURE__ */ (0, import_jsx_runtime57.jsx)("span", { className: "sr-only", children: value }),
    /* @__PURE__ */ (0, import_jsx_runtime57.jsx)(TooltipProvider, { delayDuration: 200, children: /* @__PURE__ */ (0, import_jsx_runtime57.jsxs)(Tooltip, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime57.jsx)(TooltipTrigger, { asChild: true, children: /* @__PURE__ */ (0, import_jsx_runtime57.jsx)(
        Button,
        {
          type: "button",
          variant: "ghost",
          onClick: copy,
          "aria-label": `Copy ${label}`,
          className: cn(
            "h-5 w-5 min-h-0 min-w-0 shrink-0 rounded-md p-0 text-muted-foreground",
            revealOnHover && [
              "opacity-0 transition-opacity",
              // `group-hover` is the DataTable row; `group-hover/copy`
              // covers a cell used outside one, where hovering the value
              // itself should still reveal the button.
              "focus-visible:opacity-100 group-hover:opacity-100 group-hover/copy:opacity-100",
              // No hover to wait for on a touch device, so it simply shows.
              "[@media(hover:none)]:opacity-100"
            ]
          ),
          children: copied ? /* @__PURE__ */ (0, import_jsx_runtime57.jsx)(import_lucide_react29.Check, { className: "h-3 w-3" }) : /* @__PURE__ */ (0, import_jsx_runtime57.jsx)(import_lucide_react29.Copy, { className: "h-3 w-3" })
        }
      ) }),
      /* @__PURE__ */ (0, import_jsx_runtime57.jsx)(TooltipContent, { side: "top", className: "text-xs", children: copyHint })
    ] }) })
  ] });
}

// src/copy-button.tsx
var import_react13 = require("react");
var import_lucide_react30 = require("lucide-react");
var import_sonner2 = require("sonner");
var import_jsx_runtime58 = require("react/jsx-runtime");
var COPY_BUTTON_COPIED_CLASSES = "text-emerald-600 hover:text-emerald-600 dark:text-emerald-400 dark:hover:text-emerald-400";
var CopyButton = (0, import_react13.forwardRef)(
  ({
    value,
    children,
    copiedLabel = "Copied",
    label,
    toastMessage,
    errorMessage,
    variant = "primary",
    copiedVariant,
    copiedFor = 2e3,
    onCopied,
    iconClassName,
    leftIcon,
    className,
    type = "button",
    ...props
  }, ref) => {
    const [copied, setCopied] = (0, import_react13.useState)(false);
    const timer = (0, import_react13.useRef)(null);
    (0, import_react13.useEffect)(
      () => () => {
        if (timer.current) clearTimeout(timer.current);
      },
      []
    );
    const copy = async (e) => {
      e.stopPropagation();
      try {
        await navigator.clipboard.writeText(value);
      } catch {
        if (errorMessage) import_sonner2.toast.error(errorMessage);
        return;
      }
      setCopied(true);
      if (toastMessage) import_sonner2.toast.success(toastMessage);
      onCopied?.();
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), copiedFor);
    };
    const iconOnly = children === void 0 || children === null;
    const icon = cn("size-3.5 shrink-0", iconClassName);
    const tick = /* @__PURE__ */ (0, import_jsx_runtime58.jsx)(import_lucide_react30.Check, { className: icon, "aria-hidden": true });
    return /* @__PURE__ */ (0, import_jsx_runtime58.jsx)(
      Button,
      {
        ref,
        type,
        variant: copied ? copiedVariant ?? (variant === "primary" ? "outline" : variant) : variant,
        onClick: (e) => void copy(e),
        leftIcon: iconOnly ? void 0 : copied ? tick : leftIcon,
        "aria-label": iconOnly ? copied ? "Copied" : label ?? "Copy" : void 0,
        className: cn(
          iconOnly && "h-6 w-6 min-h-0 min-w-0 rounded-md p-0",
          className,
          copied && COPY_BUTTON_COPIED_CLASSES
        ),
        ...props,
        children: iconOnly ? copied ? tick : /* @__PURE__ */ (0, import_jsx_runtime58.jsx)(import_lucide_react30.Copy, { className: icon, "aria-hidden": true }) : copied ? copiedLabel : children
      }
    );
  }
);
CopyButton.displayName = "CopyButton";

// src/rotating-search-input.tsx
var import_react14 = require("react");
var import_lucide_react31 = require("lucide-react");
var import_jsx_runtime59 = require("react/jsx-runtime");
var WORD_HEIGHT = 20;
var STEP_MS = 2500;
var REST_MS = 2e3;
function RotatingSearchInput({
  value,
  onSearch,
  words,
  debounceDelay = 300,
  searchOnEnter = false,
  className,
  ariaLabel = "Search"
}) {
  const [internalValue, setInternalValue] = (0, import_react14.useState)(value ?? "");
  const [index, setIndex] = (0, import_react14.useState)(0);
  const [withTransition, setWithTransition] = (0, import_react14.useState)(true);
  const latestOnSearch = (0, import_react14.useRef)(onSearch);
  (0, import_react14.useEffect)(() => {
    latestOnSearch.current = onSearch;
  }, [onSearch]);
  const debouncedRef = (0, import_react14.useRef)(null);
  (0, import_react14.useEffect)(() => {
    let timeout = null;
    const debounced = (val) => {
      if (timeout) clearTimeout(timeout);
      timeout = setTimeout(() => latestOnSearch.current(val), debounceDelay);
    };
    debounced.cancel = () => {
      if (timeout) clearTimeout(timeout);
    };
    debouncedRef.current = debounced;
    return () => debounced.cancel();
  }, [debounceDelay]);
  (0, import_react14.useEffect)(() => {
    if (value === void 0) return;
    const timer = setTimeout(() => setInternalValue(value), 0);
    return () => clearTimeout(timer);
  }, [value]);
  const extendedWords = (0, import_react14.useMemo)(
    () => words.length === 0 ? [] : [...words, words[0]],
    [words]
  );
  const rotates = words.length > 1;
  (0, import_react14.useEffect)(() => {
    const timer = setTimeout(() => {
      setWithTransition(false);
      setIndex(0);
    }, 0);
    return () => clearTimeout(timer);
  }, [words.length]);
  const justSnapped = (0, import_react14.useRef)(false);
  (0, import_react14.useEffect)(() => {
    if (!rotates) return;
    if (index >= words.length) {
      const timer2 = setTimeout(() => {
        justSnapped.current = true;
        setWithTransition(false);
        setIndex(0);
      }, REST_MS);
      return () => clearTimeout(timer2);
    }
    const timer = setTimeout(
      () => {
        justSnapped.current = false;
        setWithTransition(true);
        setIndex(index + 1);
      },
      justSnapped.current ? STEP_MS - REST_MS : STEP_MS
    );
    return () => clearTimeout(timer);
  }, [index, words.length, rotates]);
  const shownIndex = Math.min(index, words.length);
  const handleChange = (e) => {
    setInternalValue(e.target.value);
    if (!searchOnEnter) debouncedRef.current?.(e.target.value);
    else if (e.target.value === "") latestOnSearch.current("");
  };
  const handleKeyDown = (e) => {
    if (!searchOnEnter || e.key !== "Enter" || e.nativeEvent.isComposing) return;
    e.preventDefault();
    latestOnSearch.current(internalValue);
  };
  return /* @__PURE__ */ (0, import_jsx_runtime59.jsxs)("div", { className: cn("relative", className), children: [
    !internalValue && words.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime59.jsxs)("div", { className: "pointer-events-none absolute left-8 top-1/2 z-10 flex h-5 -translate-y-1/2 items-start gap-1 overflow-hidden text-xs text-muted-foreground", children: [
      /* @__PURE__ */ (0, import_jsx_runtime59.jsx)("span", { className: "h-5 shrink-0 leading-5", children: "Search by" }),
      rotates ? /* @__PURE__ */ (0, import_jsx_runtime59.jsx)(
        "div",
        {
          style: {
            transform: `translateY(-${shownIndex * WORD_HEIGHT}px)`,
            transition: withTransition ? "transform 2s cubic-bezier(0.4, 0, 0.2, 1)" : "none"
          },
          children: extendedWords.map((word, i) => /* @__PURE__ */ (0, import_jsx_runtime59.jsx)("div", { className: "h-5 leading-5", children: word }, `${word}-${i}`))
        }
      ) : /* @__PURE__ */ (0, import_jsx_runtime59.jsx)("span", { className: "h-5 leading-5", children: words[0] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime59.jsx)(import_lucide_react31.Search, { className: "pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" }),
    /* @__PURE__ */ (0, import_jsx_runtime59.jsx)(
      Input,
      {
        type: "text",
        "aria-label": ariaLabel,
        value: internalValue,
        placeholder: "",
        onChange: handleChange,
        onKeyDown: handleKeyDown,
        className: "!h-8 min-h-0 bg-muted/50 pl-8 text-xs"
      }
    )
  ] });
}

// src/column-manager.tsx
var import_react15 = require("react");
var import_core = require("@dnd-kit/core");
var import_sortable = require("@dnd-kit/sortable");
var import_utilities = require("@dnd-kit/utilities");
var import_lucide_react32 = require("lucide-react");
var import_jsx_runtime60 = require("react/jsx-runtime");
function SortableColumnRow({
  id,
  label,
  visibility,
  pinned,
  pinnedReason
}) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging
  } = (0, import_sortable.useSortable)({
    id,
    // Both halves matter. `draggable` is the request — a fixed column cannot be
    // picked up. `droppable` is what makes it actually stay put: without it the
    // row is still a valid drop target, so dragging any other row onto it
    // pushes it down and the "fixed" column has moved after all.
    disabled: pinned ? { draggable: true, droppable: true } : void 0
  });
  const style = {
    // A pinned row takes no transform at all, so it holds its place while the
    // movable rows animate around it.
    transform: pinned ? void 0 : import_utilities.CSS.Transform.toString(transform),
    transition: pinned ? void 0 : transition,
    // Above its neighbours while moving, so it slides over them rather than
    // disappearing behind the next row's background.
    zIndex: isDragging ? 10 : void 0
  };
  return /* @__PURE__ */ (0, import_jsx_runtime60.jsxs)(
    "div",
    {
      ref: setNodeRef,
      style,
      className: cn(
        "flex items-center gap-2 rounded-md px-2 py-1.5 text-[12.5px] text-foreground",
        isDragging && "bg-muted opacity-90",
        // No hover affordance on a pinned row: there is nothing to pick up.
        !isDragging && !pinned && "hover:bg-muted/50"
      ),
      children: [
        pinned ? /* @__PURE__ */ (0, import_jsx_runtime60.jsxs)(
          "span",
          {
            title: pinnedReason,
            "aria-label": `${label} column is fixed in place`,
            className: "flex min-w-0 flex-1 cursor-not-allowed items-center gap-2",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime60.jsx)(import_lucide_react32.GripVertical, { className: "h-3.5 w-3.5 shrink-0 text-muted-foreground/30" }),
              /* @__PURE__ */ (0, import_jsx_runtime60.jsx)("span", { className: "truncate", children: label })
            ]
          }
        ) : /* @__PURE__ */ (0, import_jsx_runtime60.jsxs)(
          "span",
          {
            className: "flex min-w-0 flex-1 cursor-grab items-center gap-2 active:cursor-grabbing",
            ...attributes,
            ...listeners,
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime60.jsx)(import_lucide_react32.GripVertical, { className: "h-3.5 w-3.5 shrink-0 text-muted-foreground" }),
              /* @__PURE__ */ (0, import_jsx_runtime60.jsx)("span", { className: "truncate", children: label })
            ]
          }
        ),
        visibility && (visibility.lockedReason ? (
          /**
           * A locked column renders grey, not the primary blue a live tick
           * uses: blue says "you chose this", and nobody chose this. The
           * tooltip hangs off a wrapping span rather than the Checkbox, because
           * a disabled control receives no pointer events and a trigger on the
           * box itself would never fire. The span also carries the not-allowed
           * cursor and is focusable, so the reason is reachable by keyboard as
           * well as hover.
           */
          /* @__PURE__ */ (0, import_jsx_runtime60.jsx)(TooltipProvider, { delayDuration: 150, children: /* @__PURE__ */ (0, import_jsx_runtime60.jsxs)(Tooltip, { children: [
            /* @__PURE__ */ (0, import_jsx_runtime60.jsx)(TooltipTrigger, { asChild: true, children: /* @__PURE__ */ (0, import_jsx_runtime60.jsx)(
              "span",
              {
                tabIndex: 0,
                className: "shrink-0 cursor-not-allowed rounded-sm",
                children: /* @__PURE__ */ (0, import_jsx_runtime60.jsx)(
                  Checkbox,
                  {
                    checked: true,
                    disabled: true,
                    "aria-label": `${label} column is always shown`,
                    className: "pointer-events-none border-border opacity-100 data-[state=checked]:border-border data-[state=checked]:bg-muted-foreground/40 data-[state=checked]:text-foreground/70"
                  }
                )
              }
            ) }),
            /* @__PURE__ */ (0, import_jsx_runtime60.jsx)(TooltipContent, { className: "max-w-[15rem]", children: visibility.lockedReason })
          ] }) })
        ) : /* @__PURE__ */ (0, import_jsx_runtime60.jsx)(
          Checkbox,
          {
            checked: visibility.checked,
            onCheckedChange: visibility.onToggle,
            "aria-label": `Show ${label} column`,
            className: "shrink-0"
          }
        ))
      ]
    }
  );
}
function ColumnManager({
  columns,
  order,
  onOrderChange,
  hiddenKeys,
  onHiddenKeysChange,
  fixedKeys = [],
  pinnedKeys = [],
  fixedReason = "Always shown. The table needs this column to make sense.",
  pinnedReason = "Fixed in place. This column stays frozen at the left of the table.",
  onReset,
  label = "Columns",
  iconOnly = false,
  className,
  align = "end"
}) {
  const canToggleVisibility = !!hiddenKeys && !!onHiddenKeysChange;
  const hidden = (0, import_react15.useMemo)(() => hiddenKeys ?? [], [hiddenKeys]);
  const immovable = pinnedKeys;
  const byKey = (0, import_react15.useMemo)(
    () => new Map(columns.map((c) => [c.key, c])),
    [columns]
  );
  const ordered = (0, import_react15.useMemo)(
    () => order.map((k) => byKey.get(k)).filter((c) => !!c),
    [order, byKey]
  );
  const isCustomised = order.join("|") !== columns.map((c) => c.key).join("|") || hidden.length > 0;
  const toggleVisibility = (key) => {
    if (!onHiddenKeysChange || fixedKeys.includes(key)) return;
    onHiddenKeysChange(
      hidden.includes(key) ? hidden.filter((k) => k !== key) : [...hidden, key]
    );
  };
  const sensors = (0, import_core.useSensors)(
    (0, import_core.useSensor)(import_core.PointerSensor, { activationConstraint: { distance: 4 } }),
    (0, import_core.useSensor)(import_core.KeyboardSensor, {
      coordinateGetter: import_sortable.sortableKeyboardCoordinates
    })
  );
  const movableKeys = (0, import_react15.useMemo)(
    () => order.filter((k) => !immovable.includes(k)),
    [order, immovable]
  );
  const onDragEnd = (e) => {
    const { active, over } = e;
    if (!over || active.id === over.id) return;
    const from = movableKeys.indexOf(active.id);
    const to = movableKeys.indexOf(over.id);
    if (from === -1 || to === -1) return;
    const moved = (0, import_sortable.arrayMove)(movableKeys, from, to);
    let next = 0;
    onOrderChange(
      order.map((key) => immovable.includes(key) ? key : moved[next++])
    );
  };
  return /* @__PURE__ */ (0, import_jsx_runtime60.jsxs)(Popover, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime60.jsx)(PopoverTrigger, { asChild: true, children: /* @__PURE__ */ (0, import_jsx_runtime60.jsx)(
      Button,
      {
        variant: "outline",
        size: "sm",
        "aria-label": iconOnly ? label : void 0,
        leftIcon: /* @__PURE__ */ (0, import_jsx_runtime60.jsx)(import_lucide_react32.GripVertical, { className: "h-3.5 w-3.5" }),
        className: cn(
          // Compact by default so it sits level with filter chips rather than
          // towering over them at Button's own `sm` height.
          // Dark text and a visible lift: elevation.control's shadow-sm barely
          // reads at this compact size. Matches ToolbarButton beside it.
          "h-auto min-h-0 shrink-0 py-1 text-foreground shadow-[0_1px_2px_rgba(15,23,42,0.08),0_2px_8px_rgba(15,23,42,0.12)]",
          className
        ),
        children: iconOnly ? null : label
      }
    ) }),
    /* @__PURE__ */ (0, import_jsx_runtime60.jsxs)(
      PopoverContent,
      {
        align,
        className: "flex max-h-[var(--radix-popover-content-available-height)] w-56 flex-col overflow-hidden p-2",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime60.jsx)("p", { className: "shrink-0 px-2 pb-1.5 text-[11px] font-medium text-muted-foreground", children: canToggleVisibility ? "Drag to reorder \xB7 tick to show" : "Drag to reorder" }),
          /* @__PURE__ */ (0, import_jsx_runtime60.jsx)(
            import_core.DndContext,
            {
              sensors,
              collisionDetection: import_core.closestCenter,
              onDragEnd,
              children: /* @__PURE__ */ (0, import_jsx_runtime60.jsx)(
                import_sortable.SortableContext,
                {
                  items: movableKeys,
                  strategy: import_sortable.verticalListSortingStrategy,
                  children: /* @__PURE__ */ (0, import_jsx_runtime60.jsx)("div", { className: "flex min-h-0 flex-1 flex-col gap-0.5 overflow-y-auto", children: ordered.map((col) => /* @__PURE__ */ (0, import_jsx_runtime60.jsx)(
                    SortableColumnRow,
                    {
                      id: col.key,
                      label: col.label,
                      pinned: immovable.includes(col.key),
                      pinnedReason,
                      visibility: canToggleVisibility ? {
                        checked: !hidden.includes(col.key),
                        // A fixed column keeps a box rather than having none,
                        // so the list reads as one set of columns with some
                        // locked, not two lists.
                        lockedReason: fixedKeys.includes(col.key) ? fixedReason : void 0,
                        onToggle: () => toggleVisibility(col.key)
                      } : void 0
                    },
                    col.key
                  )) })
                }
              )
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime60.jsx)(Separator, { className: "my-2 shrink-0" }),
          isCustomised ? /* @__PURE__ */ (0, import_jsx_runtime60.jsx)(
            Button,
            {
              type: "button",
              variant: "ghost",
              size: "sm",
              leftIcon: /* @__PURE__ */ (0, import_jsx_runtime60.jsx)(import_lucide_react32.RotateCcw, { className: "h-3 w-3" }),
              onClick: onReset,
              className: "w-full justify-start text-muted-foreground hover:text-foreground",
              children: "Reset to defaults"
            }
          ) : (
            /* Nothing to undo. A disabled button here would offer an action and
               then refuse it; saying the columns already are the default answers
               the question the button was raising. */
            /* @__PURE__ */ (0, import_jsx_runtime60.jsx)("p", { className: "px-2 py-1.5 text-[12px] text-muted-foreground", children: "Columns are in their default order." })
          )
        ]
      }
    )
  ] });
}
var browserStorage = {
  getItem: (key) => typeof window === "undefined" ? null : window.localStorage.getItem(key),
  setItem: (key, value) => {
    if (typeof window !== "undefined") window.localStorage.setItem(key, value);
  },
  removeItem: (key) => {
    if (typeof window !== "undefined") window.localStorage.removeItem(key);
  }
};
var NO_HIDDEN = [];
var NOTHING_SAVED = { order: null, hidden: null };
function mergeIntoDeclared(savedOrder, declared) {
  const known = new Set(declared);
  const result = savedOrder.filter((k) => known.has(k));
  declared.forEach((key, i) => {
    if (result.includes(key)) return;
    let at = 0;
    for (let j = i - 1; j >= 0; j--) {
      const idx = result.indexOf(declared[j]);
      if (idx !== -1) {
        at = idx + 1;
        break;
      }
    }
    result.splice(at, 0, key);
  });
  return result;
}
function readSaved(storage, storageKey) {
  try {
    const raw = storage.getItem(storageKey);
    if (!raw) return NOTHING_SAVED;
    const saved = JSON.parse(raw);
    return {
      order: Array.isArray(saved?.order) ? saved.order : null,
      hidden: Array.isArray(saved?.hidden) ? saved.hidden : null
    };
  } catch {
    return NOTHING_SAVED;
  }
}
function useColumnPreferences(defaultOrder, {
  storageKey,
  storage = browserStorage,
  defaultHidden = NO_HIDDEN
} = {}) {
  const defaultKey = defaultOrder.join("|");
  const defaultHiddenKey = defaultHidden.join("|");
  const [loaded, setLoaded] = (0, import_react15.useState)({ key: storageKey, saved: NOTHING_SAVED });
  const saved = loaded.key === storageKey ? loaded.saved : NOTHING_SAVED;
  (0, import_react15.useEffect)(() => {
    if (!storageKey) return;
    setLoaded({ key: storageKey, saved: readSaved(storage, storageKey) });
  }, [storageKey]);
  const prefs = (0, import_react15.useMemo)(() => {
    const known = new Set(defaultOrder);
    const savedOrder = saved.order ?? [];
    const order = saved.order ? mergeIntoDeclared(savedOrder, defaultOrder) : defaultOrder;
    if (!saved.hidden) {
      return { order, hidden: defaultHidden.filter((k) => known.has(k)) };
    }
    const savedHidden = saved.hidden.filter((k) => known.has(k));
    if (!saved.order) return { order, hidden: savedHidden };
    const decided = /* @__PURE__ */ new Set([...savedOrder, ...saved.hidden]);
    return {
      order,
      hidden: [
        ...savedHidden,
        ...defaultHidden.filter(
          (k) => known.has(k) && !decided.has(k) && !savedHidden.includes(k)
        )
      ]
    };
  }, [saved, defaultKey, defaultHiddenKey]);
  const persist = (0, import_react15.useCallback)(
    (next) => {
      const known = new Set(next.order);
      const keep = (list) => (list ?? []).filter((k) => !known.has(k));
      const written = {
        order: [...next.order, ...keep(saved.order)],
        hidden: [...next.hidden, ...keep(saved.hidden)]
      };
      setLoaded({ key: storageKey, saved: written });
      if (!storageKey) return;
      try {
        storage.setItem(storageKey, JSON.stringify(written));
      } catch {
      }
    },
    [storageKey, storage, saved]
  );
  const setOrder = (0, import_react15.useCallback)(
    (order) => persist({ order, hidden: prefs.hidden }),
    [persist, prefs.hidden]
  );
  const setHidden = (0, import_react15.useCallback)(
    (hidden) => persist({ order: prefs.order, hidden }),
    [persist, prefs.order]
  );
  const reset = (0, import_react15.useCallback)(() => {
    setLoaded({ key: storageKey, saved: NOTHING_SAVED });
    if (!storageKey) return;
    try {
      storage.removeItem(storageKey);
    } catch {
    }
  }, [storageKey, storage]);
  return {
    order: prefs.order,
    hidden: prefs.hidden,
    setOrder,
    setHidden,
    reset,
    managerProps: {
      order: prefs.order,
      onOrderChange: setOrder,
      hiddenKeys: prefs.hidden,
      onHiddenKeysChange: setHidden,
      onReset: reset
    }
  };
}
function applyColumnPreferences(columns, { order, hidden } = {}, pinnedKeys = ["action"]) {
  const pinned = columns.filter((c) => pinnedKeys.includes(c.key));
  const movable = columns.filter((c) => !pinnedKeys.includes(c.key));
  const arranged = order?.length ? (() => {
    const byKey = new Map(movable.map((c) => [c.key, c]));
    const seen = order.map((k) => byKey.get(k)).filter((c) => !!c);
    const missing = movable.filter((c) => !order.includes(c.key));
    return [...seen, ...missing];
  })() : movable;
  const visible = hidden?.length ? arranged.filter((c) => !hidden.includes(c.key)) : arranged;
  return [...visible, ...pinned];
}

// src/page-header.tsx
var import_jsx_runtime61 = require("react/jsx-runtime");
function PageHeader({ title, titleAriaLabel, subtitle, actions, className }) {
  return /* @__PURE__ */ (0, import_jsx_runtime61.jsxs)(
    "div",
    {
      className: cn(
        "flex items-start justify-between mb-6",
        "max-sm:flex-col max-sm:gap-3 sm:max-lg:flex-wrap sm:max-lg:gap-x-4 sm:max-lg:gap-y-3",
        className
      ),
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime61.jsxs)("div", { className: "max-lg:min-w-0", children: [
          /* @__PURE__ */ (0, import_jsx_runtime61.jsx)(
            "h1",
            {
              className: "text-xl font-semibold text-foreground tracking-tight flex items-center gap-2.5 flex-wrap",
              ...titleAriaLabel ? { "aria-label": titleAriaLabel } : {},
              children: title
            }
          ),
          subtitle && /* @__PURE__ */ (0, import_jsx_runtime61.jsx)("p", { className: "text-sm text-muted-foreground mt-0.5", children: subtitle })
        ] }),
        actions && /* @__PURE__ */ (0, import_jsx_runtime61.jsx)("div", { className: "flex items-center gap-2 max-lg:flex-wrap max-lg:[&>div]:flex-wrap", children: actions })
      ]
    }
  );
}

// src/code.tsx
var import_react16 = require("react");
var import_lucide_react33 = require("lucide-react");
var import_jsx_runtime62 = require("react/jsx-runtime");
var Code = (0, import_react16.forwardRef)(
  ({ className, children, ...props }, ref) => {
    return /* @__PURE__ */ (0, import_jsx_runtime62.jsx)(
      "code",
      {
        ref,
        className: cn(
          "rounded-md bg-muted px-1.5 py-0.5 font-mono text-[13px] text-foreground ring-1 ring-border",
          className
        ),
        ...props,
        children
      }
    );
  }
);
Code.displayName = "Code";
var CodeBlock = (0, import_react16.forwardRef)(
  ({
    code,
    filename,
    language,
    hideCopy = false,
    wrap = false,
    className,
    ...props
  }, ref) => {
    const [copied, setCopied] = (0, import_react16.useState)(false);
    const handleCopy = (0, import_react16.useCallback)(async () => {
      try {
        await navigator.clipboard.writeText(code);
        setCopied(true);
        const timer = setTimeout(() => setCopied(false), 2e3);
        return () => clearTimeout(timer);
      } catch {
      }
    }, [code]);
    const hasHeader = Boolean(filename || language);
    return /* @__PURE__ */ (0, import_jsx_runtime62.jsxs)(
      "div",
      {
        ref,
        className: cn(
          "relative overflow-hidden bg-[#0f1117] text-[#e5e7eb]",
          hasHeader ? "rounded-xl" : "rounded-xl",
          className
        ),
        ...props,
        children: [
          hasHeader && /* @__PURE__ */ (0, import_jsx_runtime62.jsxs)("div", { className: "flex items-center justify-between bg-[#1a1f2e] px-4 py-2 border-b border-[#2a3441]", children: [
            /* @__PURE__ */ (0, import_jsx_runtime62.jsxs)("div", { className: "flex items-center gap-2.5", children: [
              filename && /* @__PURE__ */ (0, import_jsx_runtime62.jsx)("span", { className: "text-[#9ca3af] text-xs font-mono", children: filename }),
              language && /* @__PURE__ */ (0, import_jsx_runtime62.jsx)("span", { className: "rounded-md bg-[#2a3441] px-1.5 py-0.5 text-[10px] font-medium uppercase tracking-wide text-[#6b7280]", children: language })
            ] }),
            !hideCopy && /* @__PURE__ */ (0, import_jsx_runtime62.jsx)(CopyButton2, { copied, onClick: handleCopy, inHeader: true })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime62.jsxs)("div", { className: "relative", children: [
            /* @__PURE__ */ (0, import_jsx_runtime62.jsx)(
              "pre",
              {
                className: cn(
                  "p-4 font-mono text-[13px] leading-relaxed",
                  wrap ? "whitespace-pre-wrap break-words" : "overflow-x-auto",
                  // Room for the floating copy button, which a wrapped line would
                  // otherwise run underneath. Only when wrapping: a scrolling block
                  // is unchanged from before this prop existed.
                  wrap && !hasHeader && !hideCopy && "pr-12"
                ),
                children: /* @__PURE__ */ (0, import_jsx_runtime62.jsx)("code", { children: code })
              }
            ),
            !hasHeader && !hideCopy && /* @__PURE__ */ (0, import_jsx_runtime62.jsx)("div", { className: "absolute top-3 right-3", children: /* @__PURE__ */ (0, import_jsx_runtime62.jsx)(CopyButton2, { copied, onClick: handleCopy }) })
          ] })
        ]
      }
    );
  }
);
CodeBlock.displayName = "CodeBlock";
function CopyButton2({ copied, onClick, inHeader = false }) {
  return /* @__PURE__ */ (0, import_jsx_runtime62.jsx)(
    "button",
    {
      type: "button",
      "aria-label": copied ? "Copied" : "Copy code",
      onClick,
      className: cn(
        "inline-flex items-center justify-center rounded-md transition-colors duration-pg-fast ease-pg-standard",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/35",
        inHeader ? "size-6 text-[#6b7280] hover:bg-[#2a3441] hover:text-[#9ca3af]" : "size-7 bg-[#1a1f2e]/80 text-[#6b7280] hover:bg-[#1a1f2e] hover:text-[#9ca3af]"
      ),
      children: copied ? /* @__PURE__ */ (0, import_jsx_runtime62.jsx)(import_lucide_react33.Check, { className: "size-3.5 text-green-400" }) : /* @__PURE__ */ (0, import_jsx_runtime62.jsx)(import_lucide_react33.Copy, { className: "size-3.5" })
    }
  );
}

// src/avatar.tsx
var React40 = __toESM(require("react"), 1);
var AvatarPrimitive = __toESM(require("@radix-ui/react-avatar"), 1);
var import_jsx_runtime63 = require("react/jsx-runtime");
var Avatar = React40.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime63.jsx)(
  AvatarPrimitive.Root,
  {
    ref,
    className: cn("relative flex h-9 w-9 shrink-0 overflow-hidden rounded-full border border-border bg-muted", className),
    ...props
  }
));
Avatar.displayName = AvatarPrimitive.Root.displayName;
var AvatarImage = React40.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime63.jsx)(AvatarPrimitive.Image, { ref, className: cn("aspect-square h-full w-full object-cover", className), ...props }));
AvatarImage.displayName = AvatarPrimitive.Image.displayName;
var AvatarFallback = React40.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime63.jsx)(
  AvatarPrimitive.Fallback,
  {
    ref,
    className: cn("flex h-full w-full items-center justify-center rounded-full bg-muted text-xs font-medium text-muted-foreground", className),
    ...props
  }
));
AvatarFallback.displayName = AvatarPrimitive.Fallback.displayName;

// src/avatar-group.tsx
var React41 = __toESM(require("react"), 1);
var import_jsx_runtime64 = require("react/jsx-runtime");
var sizeClasses4 = {
  sm: "h-6 w-6",
  md: "h-8 w-8",
  lg: "h-10 w-10"
};
var fontSizeClasses = {
  sm: "text-[10px]",
  md: "text-xs",
  lg: "text-xs"
};
var overlapClasses = {
  sm: "-ml-2",
  md: "-ml-2",
  lg: "-ml-2"
};
var AvatarGroup = React41.forwardRef(
  ({ avatars, max = 4, size = "md", className, ...props }, ref) => {
    const visible = avatars.slice(0, max);
    const overflowCount = avatars.length - max;
    const totalSlots = visible.length + (overflowCount > 0 ? 1 : 0);
    return /* @__PURE__ */ (0, import_jsx_runtime64.jsxs)(
      "div",
      {
        ref,
        className: cn("flex items-center", className),
        ...props,
        children: [
          visible.map((avatar, index) => {
            const zIndex = totalSlots - index;
            return /* @__PURE__ */ (0, import_jsx_runtime64.jsxs)(
              Avatar,
              {
                className: cn(
                  sizeClasses4[size],
                  overlapClasses[size],
                  "ring-2 ring-background border border-border shrink-0 transition-[margin] duration-[var(--duration-pg-fast,150ms)] ease-[var(--ease-pg-standard,cubic-bezier(0.4,0,0.2,1))] first:ml-0"
                ),
                style: { zIndex },
                children: [
                  avatar.src && /* @__PURE__ */ (0, import_jsx_runtime64.jsx)(AvatarImage, { src: avatar.src, alt: avatar.alt ?? avatar.fallback }),
                  /* @__PURE__ */ (0, import_jsx_runtime64.jsx)(
                    AvatarFallback,
                    {
                      className: cn(
                        fontSizeClasses[size],
                        "font-medium"
                      ),
                      children: avatar.fallback
                    }
                  )
                ]
              },
              index
            );
          }),
          overflowCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime64.jsxs)(
            "div",
            {
              className: cn(
                sizeClasses4[size],
                overlapClasses[size],
                fontSizeClasses[size],
                "relative shrink-0 flex items-center justify-center rounded-full border border-border bg-muted text-muted-foreground font-medium ring-2 ring-background transition-[margin] duration-[var(--duration-pg-fast,150ms)] ease-[var(--ease-pg-standard,cubic-bezier(0.4,0,0.2,1))]"
              ),
              style: { zIndex: 0 },
              children: [
                "+",
                overflowCount
              ]
            }
          )
        ]
      }
    );
  }
);
AvatarGroup.displayName = "AvatarGroup";

// src/avatar-tag.tsx
var React42 = __toESM(require("react"), 1);
var AvatarPrimitive2 = __toESM(require("@radix-ui/react-avatar"), 1);
var import_lucide_react34 = require("lucide-react");
var import_jsx_runtime65 = require("react/jsx-runtime");
function getInitials(label) {
  const words = label.trim().split(/\s+/);
  if (words.length === 1) {
    return words[0].slice(0, 2).toUpperCase();
  }
  return (words[0][0] + words[words.length - 1][0]).toUpperCase();
}
var sizeConfig = {
  sm: {
    avatar: "h-[18px] w-[18px]",
    text: "text-[10px]",
    icon: "size-2.5",
    padding: "px-1.5 py-0.5 gap-1"
  },
  md: {
    avatar: "h-5 w-5",
    text: "text-xs",
    icon: "size-3",
    padding: "px-2 py-0.5 gap-1"
  },
  lg: {
    avatar: "h-6 w-6",
    text: "text-sm",
    icon: "size-3.5",
    padding: "px-2.5 py-1 gap-1.5"
  }
};
var AvatarTag = React42.forwardRef(
  ({
    label,
    src,
    alt,
    size = "md",
    onRemove,
    disabled = false,
    className,
    ...props
  }, ref) => {
    const cfg = sizeConfig[size];
    const initials = getInitials(label);
    return /* @__PURE__ */ (0, import_jsx_runtime65.jsxs)(
      "span",
      {
        ref,
        className: cn(
          "inline-flex items-center rounded-full border border-border bg-card font-medium transition-colors duration-[var(--duration-pg-fast,150ms)] ease-[var(--ease-pg-standard,cubic-bezier(0.4,0,0.2,1))]",
          cfg.padding,
          cfg.text,
          disabled && "opacity-50 cursor-not-allowed",
          className
        ),
        ...props,
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime65.jsxs)(
            AvatarPrimitive2.Root,
            {
              className: cn(
                "relative shrink-0 overflow-hidden rounded-full",
                cfg.avatar
              ),
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime65.jsx)(
                  AvatarPrimitive2.Image,
                  {
                    src,
                    alt: alt ?? label,
                    className: "aspect-square h-full w-full object-cover"
                  }
                ),
                /* @__PURE__ */ (0, import_jsx_runtime65.jsx)(
                  AvatarPrimitive2.Fallback,
                  {
                    className: cn(
                      "flex h-full w-full items-center justify-center rounded-full bg-primary/10 text-primary font-semibold leading-none",
                      cfg.text
                    ),
                    children: initials
                  }
                )
              ]
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime65.jsx)("span", { className: "leading-none select-none", children: label }),
          onRemove && /* @__PURE__ */ (0, import_jsx_runtime65.jsx)(
            "button",
            {
              type: "button",
              onClick: (e) => {
                e.stopPropagation();
                if (!disabled) onRemove();
              },
              disabled,
              className: cn(
                "flex items-center justify-center rounded-full opacity-60 transition-opacity duration-[var(--duration-pg-fast,150ms)] hover:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/35",
                disabled && "pointer-events-none"
              ),
              "aria-label": `Remove ${label}`,
              children: /* @__PURE__ */ (0, import_jsx_runtime65.jsx)(import_lucide_react34.X, { className: cfg.icon })
            }
          )
        ]
      }
    );
  }
);
AvatarTag.displayName = "AvatarTag";

// src/calendar.tsx
var React43 = __toESM(require("react"), 1);
var import_lucide_react35 = require("lucide-react");
var import_react_day_picker = require("react-day-picker");
var import_jsx_runtime66 = require("react/jsx-runtime");
var cellSize = "[--cell-size:2rem]";
function navButtonClasses(variant) {
  const base = "inline-flex items-center justify-center rounded-lg border font-medium transition-colors duration-pg-fast ease-pg-standard focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/35 disabled:pointer-events-none disabled:opacity-50";
  switch (variant) {
    case "outline":
      return cn(
        base,
        elevation.control,
        "border-border bg-card text-foreground hover:bg-muted"
      );
    case "ghost":
    default:
      return cn(
        base,
        "border-transparent bg-transparent text-foreground hover:bg-muted focus-visible:bg-muted/80 active:bg-muted/90"
      );
  }
}
function Calendar({
  className,
  classNames,
  showOutsideDays = true,
  captionLayout = "label",
  buttonVariant = "ghost",
  locale,
  formatters,
  components,
  showWeekNumber,
  fullWidth = false,
  ...props
}) {
  const defaultClassNames = (0, import_react_day_picker.getDefaultClassNames)();
  return /* @__PURE__ */ (0, import_jsx_runtime66.jsx)(
    import_react_day_picker.DayPicker,
    {
      showOutsideDays,
      showWeekNumber,
      locale,
      className: cn(
        "group/calendar bg-background p-3",
        cellSize,
        "[[data-slot=card-content]_&]:bg-transparent [[data-slot=popover-content]_&]:bg-transparent",
        String.raw`rtl:**:[.rdp-button_next>svg]:rotate-180`,
        String.raw`rtl:**:[.rdp-button_previous>svg]:rotate-180`,
        className
      ),
      captionLayout,
      formatters: {
        formatMonthDropdown: (date) => date.toLocaleString(locale?.code ?? "default", { month: "short" }),
        ...formatters
      },
      classNames: {
        root: cn(fullWidth ? "w-full" : "w-fit", defaultClassNames.root),
        months: cn(
          "relative flex flex-col gap-4 md:flex-row",
          defaultClassNames.months
        ),
        month: cn("flex w-full flex-col gap-4", defaultClassNames.month),
        nav: cn(
          "absolute inset-x-0 top-0 flex w-full items-center justify-between gap-1",
          defaultClassNames.nav
        ),
        button_previous: cn(
          navButtonClasses(buttonVariant),
          "h-[var(--cell-size)] w-[var(--cell-size)] min-h-0 min-w-0 shrink-0 p-0 select-none",
          defaultClassNames.button_previous
        ),
        button_next: cn(
          navButtonClasses(buttonVariant),
          "h-[var(--cell-size)] w-[var(--cell-size)] min-h-0 min-w-0 shrink-0 p-0 select-none",
          defaultClassNames.button_next
        ),
        month_caption: cn(
          "flex h-[var(--cell-size)] w-full items-center justify-center px-[var(--cell-size)]",
          defaultClassNames.month_caption
        ),
        dropdowns: cn(
          "flex h-[var(--cell-size)] w-full items-center justify-center gap-1.5 text-sm font-medium",
          defaultClassNames.dropdowns
        ),
        dropdown_root: cn(
          "relative rounded-md border border-border bg-card focus-within:border-ring focus-within:ring-[3px] focus-within:ring-ring/35",
          elevation.field,
          defaultClassNames.dropdown_root
        ),
        dropdown: cn("absolute inset-0 cursor-pointer opacity-0", defaultClassNames.dropdown),
        caption_label: cn(
          "font-medium select-none",
          captionLayout === "label" ? "text-sm" : "flex h-8 items-center gap-1 rounded-md pl-2 pr-1 text-sm [&>svg]:size-3.5 [&>svg]:text-muted-foreground",
          defaultClassNames.caption_label
        ),
        month_grid: cn("w-full border-collapse", defaultClassNames.month_grid),
        weekdays: cn("flex", defaultClassNames.weekdays),
        weekday: cn(
          "flex-1 rounded-md text-[0.8rem] font-normal text-muted-foreground select-none",
          defaultClassNames.weekday
        ),
        week: cn("mt-2 flex w-full", defaultClassNames.week),
        week_number_header: cn(
          "w-[var(--cell-size)] select-none",
          defaultClassNames.week_number_header
        ),
        week_number: cn(
          "text-[0.8rem] text-muted-foreground select-none",
          defaultClassNames.week_number
        ),
        day: cn(
          "group/day relative h-full w-full p-0 text-center select-none",
          fullWidth ? "h-[var(--cell-size)]" : "aspect-square",
          "[&:last-child[data-selected=true]_button]:rounded-r-md",
          showWeekNumber ? "[&:nth-child(2)[data-selected=true]_button]:rounded-l-md" : "[&:first-child[data-selected=true]_button]:rounded-l-md",
          defaultClassNames.day
        ),
        range_start: cn(
          "rounded-l-md bg-accent",
          defaultClassNames.range_start
        ),
        range_middle: cn("rounded-none bg-accent/60", defaultClassNames.range_middle),
        range_end: cn("rounded-r-md bg-accent", defaultClassNames.range_end),
        today: cn(
          "rounded-md bg-muted text-foreground data-[selected=true]:rounded-none",
          defaultClassNames.today
        ),
        outside: cn(
          "text-muted-foreground aria-selected:text-muted-foreground",
          defaultClassNames.outside
        ),
        disabled: cn("text-muted-foreground opacity-50", defaultClassNames.disabled),
        hidden: cn("invisible", defaultClassNames.hidden),
        ...classNames
      },
      components: {
        Root: ({ className: rootClass, rootRef, ...rootProps }) => /* @__PURE__ */ (0, import_jsx_runtime66.jsx)(
          "div",
          {
            "data-slot": "calendar",
            "data-full-width": fullWidth || void 0,
            ref: rootRef,
            className: cn(rootClass),
            ...rootProps
          }
        ),
        Chevron: ({ className: chClass, orientation, ...chProps }) => {
          if (orientation === "left") {
            return /* @__PURE__ */ (0, import_jsx_runtime66.jsx)(import_lucide_react35.ChevronLeft, { className: cn("size-4", chClass), ...chProps });
          }
          if (orientation === "right") {
            return /* @__PURE__ */ (0, import_jsx_runtime66.jsx)(import_lucide_react35.ChevronRight, { className: cn("size-4", chClass), ...chProps });
          }
          return /* @__PURE__ */ (0, import_jsx_runtime66.jsx)(import_lucide_react35.ChevronDown, { className: cn("size-4", chClass), ...chProps });
        },
        DayButton: CalendarDayButton,
        WeekNumber: ({ children, ...weekProps }) => /* @__PURE__ */ (0, import_jsx_runtime66.jsx)("th", { ...weekProps, children: /* @__PURE__ */ (0, import_jsx_runtime66.jsx)("div", { className: "flex h-[var(--cell-size)] w-[var(--cell-size)] min-h-[var(--cell-size)] min-w-[var(--cell-size)] items-center justify-center text-center text-xs tabular-nums", children }) }),
        ...components
      },
      ...props
    }
  );
}
function CalendarDayButton({
  className,
  day,
  modifiers,
  ...props
}) {
  const defaultClassNames = (0, import_react_day_picker.getDefaultClassNames)();
  const ref = React43.useRef(null);
  React43.useEffect(() => {
    if (modifiers.focused) ref.current?.focus();
  }, [modifiers.focused]);
  return /* @__PURE__ */ (0, import_jsx_runtime66.jsx)(
    Button,
    {
      ref,
      type: "button",
      variant: "ghost",
      ...props,
      disabled: Boolean(modifiers.disabled) || props.disabled,
      "data-day": day.date.toLocaleDateString(),
      "data-selected-single": modifiers.selected && !modifiers.range_start && !modifiers.range_end && !modifiers.range_middle,
      "data-range-start": modifiers.range_start,
      "data-range-end": modifiers.range_end,
      "data-range-middle": modifiers.range_middle,
      className: cn(
        "flex aspect-square h-auto min-h-[var(--cell-size)] w-full min-w-[var(--cell-size)] flex-col gap-1 rounded-md p-0 font-normal leading-none data-[range-end=true]:rounded-md data-[range-end=true]:rounded-r-md data-[range-end=true]:bg-primary data-[range-end=true]:text-primary-foreground data-[range-middle=true]:rounded-none data-[range-middle=true]:bg-accent data-[range-middle=true]:text-accent-foreground data-[range-start=true]:rounded-md data-[range-start=true]:rounded-l-md data-[range-start=true]:bg-primary data-[range-start=true]:text-primary-foreground data-[selected-single=true]:bg-primary data-[selected-single=true]:text-primary-foreground hover:bg-muted/80 dark:hover:bg-muted/50 [&>span]:text-xs [&>span]:opacity-70",
        // Full-width mode: wide cells keep the default height rather than
        // squaring up to their new width.
        "group-data-[full-width=true]/calendar:aspect-auto group-data-[full-width=true]/calendar:h-[var(--cell-size)]",
        "group-data-[focused=true]/day:relative group-data-[focused=true]/day:z-10 group-data-[focused=true]/day:border group-data-[focused=true]/day:border-ring group-data-[focused=true]/day:ring-[3px] group-data-[focused=true]/day:ring-ring/35",
        defaultClassNames.day,
        className
      )
    }
  );
}

// src/date-picker.tsx
var import_react17 = require("react");
var import_react_dom = require("react-dom");
var import_react_remove_scroll2 = require("react-remove-scroll");
var import_lucide_react36 = require("lucide-react");
var import_framer_motion = require("framer-motion");
var import_jsx_runtime67 = require("react/jsx-runtime");
var MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December"
];
var DAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
var PRIMARY = "#0061E3";
var CALENDAR_W = 296;
var TIME_COL_W = 58;
var TIME_ITEM_H = 28;
var TIME_COL_H = 232;
function daysInMonth(y, m) {
  return new Date(y, m + 1, 0).getDate();
}
function firstDayOf(y, m) {
  return new Date(y, m, 1).getDay();
}
function pad(n) {
  return String(n).padStart(2, "0");
}
function parseValue(s) {
  if (!s) return null;
  const [datePart, timePart = ""] = s.trim().split(/[ T]/);
  const [y, m, d] = datePart.split("-").map(Number);
  if (!y || !m || !d) return null;
  const [hh = 0, mm = 0, ss = 0] = timePart ? timePart.split(":").map(Number) : [];
  return {
    y,
    m: m - 1,
    d,
    hh: Number.isFinite(hh) ? hh : 0,
    mm: Number.isFinite(mm) ? mm : 0,
    ss: Number.isFinite(ss) ? ss : 0
  };
}
function parseYMD(s) {
  const p = parseValue(s);
  return p ? { y: p.y, m: p.m, d: p.d } : null;
}
function toYMD(y, m, d) {
  return `${y}-${pad(m + 1)}-${pad(d)}`;
}
function formatValue(p, showTime, showSecond) {
  const date = toYMD(p.y, p.m, p.d);
  if (!showTime) return date;
  return showSecond ? `${date} ${pad(p.hh)}:${pad(p.mm)}:${pad(p.ss)}` : `${date} ${pad(p.hh)}:${pad(p.mm)}`;
}
function displayTime(p, showSecond) {
  const period = p.hh < 12 ? "AM" : "PM";
  const h12 = p.hh % 12 === 0 ? 12 : p.hh % 12;
  const base = showSecond ? `${pad(h12)}:${pad(p.mm)}:${pad(p.ss)}` : `${pad(h12)}:${pad(p.mm)}`;
  return `${base} ${period}`;
}
function displayValue(value, showTime, showSecond) {
  const p = parseValue(value);
  if (!p) return "";
  const date = `${pad(p.d)} ${MONTHS[p.m].slice(0, 3)} ${p.y}`;
  return showTime ? `${date}, ${displayTime(p, showSecond)}` : date;
}
function step(n) {
  return Math.max(1, Math.floor(n ?? 1));
}
function TimeColumn({
  label,
  items,
  selected,
  onSelect,
  render,
  height = TIME_COL_H,
  tone = "solid"
}) {
  const ref = (0, import_react17.useRef)(null);
  const index = items.indexOf(selected);
  const scrolledRef = (0, import_react17.useRef)(false);
  (0, import_react17.useEffect)(() => {
    const el = ref.current;
    if (!el || index < 0) return;
    el.scrollTo({
      top: index * TIME_ITEM_H,
      behavior: scrolledRef.current ? "smooth" : "auto"
    });
    scrolledRef.current = true;
  }, [index]);
  return /* @__PURE__ */ (0, import_jsx_runtime67.jsxs)("div", { className: "flex flex-col border-l border-border", style: { width: TIME_COL_W }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime67.jsx)(
      "div",
      {
        className: cn(
          "py-1 text-center",
          tone === "subtle" ? "text-[0.8rem] font-normal text-muted-foreground" : "text-[11px] font-semibold uppercase tracking-wider text-muted-foreground/70"
        ),
        children: label
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime67.jsxs)(
      "div",
      {
        ref,
        className: "overflow-y-auto",
        style: { height, scrollbarWidth: "none", msOverflowStyle: "none" },
        children: [
          items.map((item) => {
            const active = item === selected;
            return /* @__PURE__ */ (0, import_jsx_runtime67.jsx)(
              "button",
              {
                type: "button",
                onClick: () => onSelect(item),
                className: cn(
                  "flex items-center justify-center rounded-md text-[13px] transition-colors",
                  tone === "subtle" ? cn(
                    // Inset, so a tinted row never touches the dividers.
                    "mx-1 w-[calc(100%-0.5rem)] tabular-nums",
                    active ? "bg-primary/10 font-medium text-primary" : "font-normal text-foreground/75 hover:bg-muted/80"
                  ) : cn(
                    "w-full font-medium",
                    active ? "font-semibold text-white" : "text-foreground hover:bg-muted"
                  )
                ),
                style: {
                  height: TIME_ITEM_H,
                  background: active && tone === "solid" ? PRIMARY : void 0
                },
                children: render ? render(item) : String(item)
              },
              String(item)
            );
          }),
          /* @__PURE__ */ (0, import_jsx_runtime67.jsx)("div", { style: { height: height - TIME_ITEM_H } })
        ]
      }
    )
  ] });
}
function DatePicker({ value, onChange, placeholder = "Select date", className, min, max, label, showTime = false, showNow = true }) {
  const today = /* @__PURE__ */ new Date();
  const parsed = parseValue(value);
  const timeOptions = (0, import_react17.useMemo)(
    () => typeof showTime === "object" ? showTime : {},
    [showTime]
  );
  const withTime = showTime !== false && showTime !== void 0;
  const use12Hours = timeOptions.use12Hours ?? true;
  const showSecond = timeOptions.showSecond ?? false;
  const [open, setOpen] = (0, import_react17.useState)(false);
  const [panelPos, setPanelPos] = (0, import_react17.useState)({ top: 0, left: 0 });
  const [viewYear, setViewYear] = (0, import_react17.useState)(parsed?.y ?? today.getFullYear());
  const [viewMonth, setViewMonth] = (0, import_react17.useState)(parsed?.m ?? today.getMonth());
  const [yearMenu, setYearMenu] = (0, import_react17.useState)(false);
  const [monthMenu, setMonthMenu] = (0, import_react17.useState)(false);
  const [mounted, setMounted] = (0, import_react17.useState)(false);
  const triggerRef = (0, import_react17.useRef)(null);
  const panelRef = (0, import_react17.useRef)(null);
  (0, import_react17.useEffect)(() => {
    setMounted(true);
  }, []);
  (0, import_react17.useEffect)(() => {
    if (parsed) {
      setViewYear(parsed.y);
      setViewMonth(parsed.m);
    }
  }, [value]);
  const columnCount = withTime ? (showSecond ? 3 : 2) + (use12Hours ? 1 : 0) : 0;
  const PANEL_W2 = CALENDAR_W + columnCount * TIME_COL_W;
  const PANEL_H2 = withTime ? 392 : 340;
  function openPanel() {
    if (!triggerRef.current) return;
    const trigger = triggerRef.current;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    trigger.scrollIntoView({ block: "center", behavior: "auto" });
    requestAnimationFrame(() => {
      if (!triggerRef.current) return;
      const rect = triggerRef.current.getBoundingClientRect();
      let left = rect.left;
      if (left + PANEL_W2 > vw - 8) left = vw - PANEL_W2 - 8;
      if (left < 8) left = 8;
      let top = rect.bottom + 6;
      if (top + PANEL_H2 > vh - 8) top = rect.top - PANEL_H2 - 6;
      if (top < 8) top = 8;
      setPanelPos({ top, left });
      setOpen(true);
    });
  }
  function closePanel() {
    setOpen(false);
    setYearMenu(false);
    setMonthMenu(false);
  }
  (0, import_react17.useEffect)(() => {
    if (!open) return;
    function handler(e) {
      const inTrigger = triggerRef.current?.contains(e.target);
      const inPanel = panelRef.current?.contains(e.target);
      if (!inTrigger && !inPanel) closePanel();
    }
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [open]);
  function prevMonth() {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((y) => y - 1);
    } else setViewMonth((m) => m - 1);
  }
  function nextMonth() {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((y) => y + 1);
    } else setViewMonth((m) => m + 1);
  }
  const totalDays = daysInMonth(viewYear, viewMonth);
  const firstDay = firstDayOf(viewYear, viewMonth);
  const prevTotal = daysInMonth(viewYear, viewMonth === 0 ? 11 : viewMonth - 1);
  const minParsed = parseYMD(min ?? "");
  const maxParsed = parseYMD(max ?? "");
  function isDisabled(y, m, d) {
    const day = new Date(y, m, d);
    if (minParsed && day < new Date(minParsed.y, minParsed.m, minParsed.d)) return true;
    if (maxParsed && day > new Date(maxParsed.y, maxParsed.m, maxParsed.d)) return true;
    return false;
  }
  const cells = [];
  for (let i = 0; i < firstDay; i++) {
    const d = prevTotal - firstDay + 1 + i;
    const m = viewMonth === 0 ? 11 : viewMonth - 1;
    const y = viewMonth === 0 ? viewYear - 1 : viewYear;
    cells.push({ d, m, y, current: false });
  }
  for (let d = 1; d <= totalDays; d++) cells.push({ d, m: viewMonth, y: viewYear, current: true });
  const remaining = 42 - cells.length;
  for (let d = 1; d <= remaining; d++) {
    const m = viewMonth === 11 ? 0 : viewMonth + 1;
    const y = viewMonth === 11 ? viewYear + 1 : viewYear;
    cells.push({ d, m, y, current: false });
  }
  const years = Array.from({ length: 15 }, (_, i) => today.getFullYear() - 2 + i);
  const fallback = parseValue(`2000-01-01 ${timeOptions.defaultValue ?? "00:00"}`);
  const current = parsed ?? {
    y: today.getFullYear(),
    m: today.getMonth(),
    d: today.getDate(),
    hh: fallback.hh,
    mm: fallback.mm,
    ss: fallback.ss
  };
  const emit = (0, import_react17.useCallback)(
    (next) => onChange(formatValue(next, withTime, showSecond)),
    [onChange, withTime, showSecond]
  );
  function patchTime(patch) {
    emit({ ...current, ...patch });
  }
  const hourStep = step(timeOptions.hourStep);
  const minuteStep = step(timeOptions.minuteStep);
  const secondStep = step(timeOptions.secondStep);
  const hourItems = use12Hours ? Array.from({ length: Math.ceil(12 / hourStep) }, (_, i) => i * hourStep % 12) : Array.from({ length: Math.ceil(24 / hourStep) }, (_, i) => i * hourStep);
  const minuteItems = Array.from({ length: Math.ceil(60 / minuteStep) }, (_, i) => i * minuteStep);
  const secondItems = Array.from({ length: Math.ceil(60 / secondStep) }, (_, i) => i * secondStep);
  const selectedHour = use12Hours ? current.hh % 12 : current.hh;
  const selectedMeridiem = current.hh < 12 ? "AM" : "PM";
  function selectHour(h) {
    if (!use12Hours) return patchTime({ hh: h });
    patchTime({ hh: selectedMeridiem === "AM" ? h : h + 12 });
  }
  function selectMeridiem(p) {
    const base = current.hh % 12;
    patchTime({ hh: p === "AM" ? base : base + 12 });
  }
  function selectDay(cell) {
    if (!cell.current) {
      setViewYear(cell.y);
      setViewMonth(cell.m);
    }
    if (cell.current && isDisabled(cell.y, cell.m, cell.d)) return;
    emit({ y: cell.y, m: cell.m, d: cell.d, hh: current.hh, mm: current.mm, ss: current.ss });
    if (!withTime) setOpen(false);
  }
  function selectNow() {
    const n = /* @__PURE__ */ new Date();
    if (isDisabled(n.getFullYear(), n.getMonth(), n.getDate())) return;
    emit({
      y: n.getFullYear(),
      m: n.getMonth(),
      d: n.getDate(),
      hh: n.getHours(),
      mm: n.getMinutes(),
      ss: n.getSeconds()
    });
    closePanel();
  }
  const isToday = (c) => c.d === today.getDate() && c.m === today.getMonth() && c.y === today.getFullYear();
  const isSelected = (c) => !!parsed && c.d === parsed.d && c.m === parsed.m && c.y === parsed.y;
  const calendar = /* @__PURE__ */ (0, import_jsx_runtime67.jsxs)("div", { style: { width: CALENDAR_W }, className: "flex flex-col", children: [
    /* @__PURE__ */ (0, import_jsx_runtime67.jsxs)("div", { className: "flex items-center justify-between px-4 pt-4 pb-3", children: [
      /* @__PURE__ */ (0, import_jsx_runtime67.jsx)(
        "button",
        {
          type: "button",
          onClick: prevMonth,
          className: "w-8 h-8 rounded-full flex items-center justify-center text-muted-foreground hover:bg-muted transition-colors",
          children: /* @__PURE__ */ (0, import_jsx_runtime67.jsx)(import_lucide_react36.ChevronLeft, { className: "w-4 h-4" })
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime67.jsxs)("div", { className: "flex items-center gap-1", children: [
        /* @__PURE__ */ (0, import_jsx_runtime67.jsxs)("div", { className: "relative", children: [
          /* @__PURE__ */ (0, import_jsx_runtime67.jsxs)(
            "button",
            {
              type: "button",
              onClick: () => {
                setMonthMenu((o) => !o);
                setYearMenu(false);
              },
              className: "flex items-center gap-1 px-2 py-1 rounded-lg text-[14px] font-semibold text-foreground hover:bg-muted transition-colors",
              children: [
                MONTHS[viewMonth].slice(0, 3),
                /* @__PURE__ */ (0, import_jsx_runtime67.jsx)(import_lucide_react36.ChevronDown, { className: "w-3 h-3 text-muted-foreground" })
              ]
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime67.jsx)(import_framer_motion.AnimatePresence, { children: monthMenu && /* @__PURE__ */ (0, import_jsx_runtime67.jsx)(
            import_framer_motion.motion.div,
            {
              initial: { opacity: 0, y: -4 },
              animate: { opacity: 1, y: 0 },
              exit: { opacity: 0, y: -4 },
              transition: { duration: 0.12 },
              className: `absolute top-full left-0 z-[10000] mt-1 max-h-[220px] min-w-[130px] overflow-y-auto rounded-xl border border-border bg-popover py-1 ${elevation.popover}`,
              children: MONTHS.map((mn, mi) => /* @__PURE__ */ (0, import_jsx_runtime67.jsx)(
                "button",
                {
                  type: "button",
                  onClick: () => {
                    setViewMonth(mi);
                    setMonthMenu(false);
                  },
                  className: "w-full px-3 py-2 text-left text-[13px] text-foreground transition-colors hover:bg-muted",
                  style: { fontWeight: mi === viewMonth ? 600 : 400, color: mi === viewMonth ? PRIMARY : void 0 },
                  children: mn
                },
                mn
              ))
            }
          ) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime67.jsxs)("div", { className: "relative", children: [
          /* @__PURE__ */ (0, import_jsx_runtime67.jsxs)(
            "button",
            {
              type: "button",
              onClick: () => {
                setYearMenu((o) => !o);
                setMonthMenu(false);
              },
              className: "flex items-center gap-1 px-2 py-1 rounded-lg text-[14px] font-semibold text-foreground hover:bg-muted transition-colors",
              children: [
                viewYear,
                /* @__PURE__ */ (0, import_jsx_runtime67.jsx)(import_lucide_react36.ChevronDown, { className: "w-3 h-3 text-muted-foreground" })
              ]
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime67.jsx)(import_framer_motion.AnimatePresence, { children: yearMenu && /* @__PURE__ */ (0, import_jsx_runtime67.jsx)(
            import_framer_motion.motion.div,
            {
              initial: { opacity: 0, y: -4 },
              animate: { opacity: 1, y: 0 },
              exit: { opacity: 0, y: -4 },
              transition: { duration: 0.12 },
              className: `absolute top-full left-0 z-[10000] mt-1 max-h-[200px] min-w-[90px] overflow-y-auto rounded-xl border border-border bg-popover py-1 ${elevation.popover}`,
              children: years.map((yr) => /* @__PURE__ */ (0, import_jsx_runtime67.jsx)(
                "button",
                {
                  type: "button",
                  onClick: () => {
                    setViewYear(yr);
                    setYearMenu(false);
                  },
                  className: "w-full px-3 py-2 text-left text-[13px] text-foreground transition-colors hover:bg-muted",
                  style: { fontWeight: yr === viewYear ? 600 : 400, color: yr === viewYear ? PRIMARY : void 0 },
                  children: yr
                },
                yr
              ))
            }
          ) })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime67.jsx)(
        "button",
        {
          type: "button",
          onClick: nextMonth,
          className: "w-8 h-8 rounded-full flex items-center justify-center text-muted-foreground hover:bg-muted transition-colors",
          children: /* @__PURE__ */ (0, import_jsx_runtime67.jsx)(import_lucide_react36.ChevronRight, { className: "w-4 h-4" })
        }
      )
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime67.jsx)(
      "div",
      {
        className: "px-3 pb-1",
        style: { display: "grid", gridTemplateColumns: "repeat(7, minmax(0, 1fr))" },
        children: DAYS.map((d) => /* @__PURE__ */ (0, import_jsx_runtime67.jsx)("div", { className: "py-1 text-center text-[11.5px] font-semibold text-muted-foreground", children: d }, d))
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime67.jsx)(
      "div",
      {
        className: "gap-y-0.5 px-3 pb-4",
        style: { display: "grid", gridTemplateColumns: "repeat(7, minmax(0, 1fr))" },
        children: cells.map((cell, i) => {
          const selected = isSelected(cell);
          const tod = isToday(cell);
          const disabled = cell.current && isDisabled(cell.y, cell.m, cell.d);
          return /* @__PURE__ */ (0, import_jsx_runtime67.jsx)(
            "button",
            {
              type: "button",
              onClick: () => selectDay(cell),
              disabled,
              className: cn(
                "h-9 w-9 mx-auto rounded-full text-[13px] font-medium flex items-center justify-center transition-all",
                selected && "text-white font-semibold",
                !selected && tod && "font-semibold",
                !selected && !tod && cell.current && !disabled && "text-gray-800 hover:bg-gray-100",
                !selected && !cell.current && "text-gray-300 hover:bg-gray-50",
                disabled && "opacity-30 cursor-not-allowed"
              ),
              style: selected ? { background: PRIMARY } : tod ? { background: `${PRIMARY}18`, color: PRIMARY } : {},
              children: cell.d
            },
            i
          );
        })
      }
    )
  ] });
  const timeColumns = withTime && /* @__PURE__ */ (0, import_jsx_runtime67.jsxs)("div", { className: "flex pt-3", children: [
    /* @__PURE__ */ (0, import_jsx_runtime67.jsx)(
      TimeColumn,
      {
        label: "Hr",
        items: hourItems,
        selected: selectedHour,
        onSelect: selectHour,
        render: (h) => pad(use12Hours && h === 0 ? 12 : h)
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime67.jsx)(TimeColumn, { label: "Min", items: minuteItems, selected: current.mm, onSelect: (m) => patchTime({ mm: m }), render: pad }),
    showSecond && /* @__PURE__ */ (0, import_jsx_runtime67.jsx)(TimeColumn, { label: "Sec", items: secondItems, selected: current.ss, onSelect: (s) => patchTime({ ss: s }), render: pad }),
    use12Hours && /* @__PURE__ */ (0, import_jsx_runtime67.jsx)(TimeColumn, { label: "AM/PM", items: ["AM", "PM"], selected: selectedMeridiem, onSelect: selectMeridiem })
  ] });
  const body = /* @__PURE__ */ (0, import_jsx_runtime67.jsxs)(import_jsx_runtime67.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime67.jsxs)("div", { className: "flex", children: [
      calendar,
      timeColumns
    ] }),
    withTime && /* @__PURE__ */ (0, import_jsx_runtime67.jsxs)("div", { className: "flex items-center justify-between border-t border-border px-4 py-2.5", children: [
      showNow ? /* @__PURE__ */ (0, import_jsx_runtime67.jsx)(
        "button",
        {
          type: "button",
          onClick: selectNow,
          className: "rounded-md px-1 text-[13px] font-medium transition-colors hover:underline",
          style: { color: PRIMARY },
          children: "Now"
        }
      ) : /* @__PURE__ */ (0, import_jsx_runtime67.jsx)("span", {}),
      /* @__PURE__ */ (0, import_jsx_runtime67.jsx)(
        "button",
        {
          type: "button",
          onClick: closePanel,
          className: "rounded-lg px-3 py-1.5 text-[13px] font-semibold text-white transition-opacity hover:opacity-90",
          style: { background: PRIMARY },
          children: "OK"
        }
      )
    ] })
  ] });
  const panel = /* @__PURE__ */ (0, import_jsx_runtime67.jsx)(import_framer_motion.AnimatePresence, { children: open && /* @__PURE__ */ (0, import_jsx_runtime67.jsx)(
    import_framer_motion.motion.div,
    {
      ref: panelRef,
      initial: { opacity: 0, scale: 0.97, y: -6 },
      animate: { opacity: 1, scale: 1, y: 0 },
      exit: { opacity: 0, scale: 0.97, y: -6 },
      transition: { duration: 0.16, ease: [0.16, 1, 0.3, 1] },
      className: cn(
        "isolate rounded-2xl border border-border bg-popover text-popover-foreground select-none dark:shadow-black/40",
        elevation.popover
      ),
      style: {
        position: "fixed",
        top: panelPos.top,
        left: panelPos.left,
        width: PANEL_W2,
        zIndex: 2e4,
        // A modal Radix Dialog sets `pointer-events: none` on <body> while
        // it is open, and this panel is portaled to <body> — so without
        // this every click on a day landed on nothing and the calendar
        // looked frozen inside a Dialog or Drawer. Hit-testing is
        // per-element, so re-enabling it here is enough; the page behind
        // the dialog stays inert. The click still reaches the dialog's
        // DismissableLayer through React's portal event propagation, so it
        // is treated as inside and does not dismiss the dialog.
        pointerEvents: "auto",
        backgroundColor: "var(--popover)",
        boxShadow: "0 16px 40px rgba(0,0,0,0.12), 0 4px 12px rgba(0,0,0,0.07)"
      },
      children: /* @__PURE__ */ (0, import_jsx_runtime67.jsx)(ScrollLockTakeover, { children: withTime ? /* @__PURE__ */ (0, import_jsx_runtime67.jsx)(import_react_remove_scroll2.RemoveScroll, { allowPinchZoom: true, children: body }) : body })
    }
  ) });
  return /* @__PURE__ */ (0, import_jsx_runtime67.jsxs)("div", { className: cn("relative", className), children: [
    label && /* @__PURE__ */ (0, import_jsx_runtime67.jsx)("p", { className: "mb-2 text-sm font-medium text-foreground", children: label }),
    /* @__PURE__ */ (0, import_jsx_runtime67.jsxs)(
      "button",
      {
        ref: triggerRef,
        type: "button",
        onClick: () => open ? closePanel() : openPanel(),
        className: cn(
          // Same box as Input and Select (h-11, rounded-lg, px-4), so a date
          // field sitting beside a text field lines up with it. It was h-12 /
          // rounded-xl / px-5, which read as a different, larger control.
          "flex h-11 min-h-11 w-full items-center gap-2.5 rounded-lg border border-border bg-card px-4 text-left text-[15px] transition-colors",
          elevation.field,
          open ? "border-ring ring-2 ring-ring/20" : "hover:border-muted-foreground/45"
        ),
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime67.jsx)(import_lucide_react36.CalendarDays, { className: "size-[1.125rem] shrink-0 text-muted-foreground" }),
          /* @__PURE__ */ (0, import_jsx_runtime67.jsx)("span", { className: cn("flex-1", value ? "text-foreground" : "text-muted-foreground"), children: value ? displayValue(value, withTime, showSecond) : placeholder }),
          /* @__PURE__ */ (0, import_jsx_runtime67.jsx)(import_lucide_react36.ChevronDown, { className: cn("size-[1.125rem] shrink-0 text-muted-foreground transition-transform", open && "rotate-180") })
        ]
      }
    ),
    mounted && (0, import_react_dom.createPortal)(panel, document.body)
  ] });
}

// src/chart.tsx
var React44 = __toESM(require("react"), 1);
var RechartsPrimitive = __toESM(require("recharts"), 1);
var import_jsx_runtime68 = require("react/jsx-runtime");
var THEMES = { light: "", dark: ".dark" };
var INITIAL_DIMENSION = { width: 320, height: 200 };
var ChartContext = React44.createContext(null);
function useChart() {
  const context = React44.useContext(ChartContext);
  if (!context) {
    throw new Error("useChart must be used within a <ChartContainer />");
  }
  return context;
}
function ChartContainer({
  id,
  className,
  children,
  config,
  initialDimension = INITIAL_DIMENSION,
  ...props
}) {
  const uniqueId = React44.useId();
  const chartId = `chart-${id ?? uniqueId.replace(/:/g, "")}`;
  return /* @__PURE__ */ (0, import_jsx_runtime68.jsx)(ChartContext.Provider, { value: { config }, children: /* @__PURE__ */ (0, import_jsx_runtime68.jsxs)(
    "div",
    {
      "data-slot": "chart",
      "data-chart": chartId,
      className: cn(
        "flex aspect-video justify-center text-xs [&_.recharts-cartesian-axis-tick_text]:fill-muted-foreground [&_.recharts-cartesian-grid_line[stroke='#ccc']]:stroke-border/50 [&_.recharts-curve.recharts-tooltip-cursor]:stroke-border [&_.recharts-dot[stroke='#fff']]:stroke-transparent [&_.recharts-layer]:outline-hidden [&_.recharts-polar-grid_[stroke='#ccc']]:stroke-border [&_.recharts-radial-bar-background-sector]:fill-muted [&_.recharts-rectangle.recharts-tooltip-cursor]:fill-muted [&_.recharts-reference-line_[stroke='#ccc']]:stroke-border [&_.recharts-sector]:outline-hidden [&_.recharts-sector[stroke='#fff']]:stroke-transparent [&_.recharts-surface]:outline-hidden",
        className
      ),
      ...props,
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime68.jsx)(ChartStyle, { id: chartId, config }),
        /* @__PURE__ */ (0, import_jsx_runtime68.jsx)(
          RechartsPrimitive.ResponsiveContainer,
          {
            initialDimension,
            children
          }
        )
      ]
    }
  ) });
}
var ChartStyle = ({ id, config }) => {
  const colorConfig = Object.entries(config).filter(
    ([, config2]) => config2.theme ?? config2.color
  );
  if (!colorConfig.length) {
    return null;
  }
  return /* @__PURE__ */ (0, import_jsx_runtime68.jsx)(
    "style",
    {
      dangerouslySetInnerHTML: {
        __html: Object.entries(THEMES).map(
          ([theme, prefix]) => `
${prefix} [data-chart=${id}] {
${colorConfig.map(([key, itemConfig]) => {
            const color = itemConfig.theme?.[theme] ?? itemConfig.color;
            return color ? `  --color-${key}: ${color};` : null;
          }).join("\n")}
}
`
        ).join("\n")
      }
    }
  );
};
var ChartTooltip = RechartsPrimitive.Tooltip;
function ChartTooltipContent({
  active,
  payload,
  className,
  indicator = "dot",
  hideLabel = false,
  hideIndicator = false,
  label,
  labelFormatter,
  labelClassName,
  formatter,
  color,
  nameKey,
  labelKey
}) {
  const { config } = useChart();
  const tooltipLabel = React44.useMemo(() => {
    if (hideLabel || !payload?.length) {
      return null;
    }
    const [item] = payload;
    const key = `${labelKey ?? item?.dataKey ?? item?.name ?? "value"}`;
    const itemConfig = getPayloadConfigFromPayload(config, item, key);
    const value = !labelKey && typeof label === "string" ? config[label]?.label ?? label : itemConfig?.label;
    if (labelFormatter) {
      return /* @__PURE__ */ (0, import_jsx_runtime68.jsx)("div", { className: cn("font-medium", labelClassName), children: labelFormatter(value, payload) });
    }
    if (!value) {
      return null;
    }
    return /* @__PURE__ */ (0, import_jsx_runtime68.jsx)("div", { className: cn("font-medium", labelClassName), children: value });
  }, [
    label,
    labelFormatter,
    payload,
    hideLabel,
    labelClassName,
    config,
    labelKey
  ]);
  if (!active || !payload?.length) {
    return null;
  }
  const nestLabel = payload.length === 1 && indicator !== "dot";
  return /* @__PURE__ */ (0, import_jsx_runtime68.jsxs)(
    "div",
    {
      className: cn(
        "grid min-w-[8rem] items-start gap-1.5 rounded-lg border border-border/50 bg-background px-2.5 py-1.5 text-xs shadow-xl",
        className
      ),
      children: [
        !nestLabel ? tooltipLabel : null,
        /* @__PURE__ */ (0, import_jsx_runtime68.jsx)("div", { className: "grid gap-1.5", children: payload.filter((item) => item.type !== "none").map((item, index) => {
          const key = `${nameKey ?? item.name ?? item.dataKey ?? "value"}`;
          const itemConfig = getPayloadConfigFromPayload(config, item, key);
          const indicatorColor = color ?? item.payload?.fill ?? item.color;
          return /* @__PURE__ */ (0, import_jsx_runtime68.jsx)(
            "div",
            {
              className: cn(
                "flex w-full flex-wrap items-stretch gap-2 [&>svg]:h-2.5 [&>svg]:w-2.5 [&>svg]:text-muted-foreground",
                indicator === "dot" && "items-center"
              ),
              children: formatter && item?.value !== void 0 && item.name ? formatter(item.value, item.name, item, index, item.payload) : /* @__PURE__ */ (0, import_jsx_runtime68.jsxs)(import_jsx_runtime68.Fragment, { children: [
                itemConfig?.icon ? /* @__PURE__ */ (0, import_jsx_runtime68.jsx)(itemConfig.icon, {}) : !hideIndicator && /* @__PURE__ */ (0, import_jsx_runtime68.jsx)(
                  "div",
                  {
                    className: cn(
                      "shrink-0 rounded-[2px] border-(--color-border) bg-(--color-bg)",
                      {
                        "h-2.5 w-2.5": indicator === "dot",
                        "w-1": indicator === "line",
                        "w-0 border-[1.5px] border-dashed bg-transparent": indicator === "dashed",
                        "my-0.5": nestLabel && indicator === "dashed"
                      }
                    ),
                    style: {
                      "--color-bg": indicatorColor,
                      "--color-border": indicatorColor
                    }
                  }
                ),
                /* @__PURE__ */ (0, import_jsx_runtime68.jsxs)(
                  "div",
                  {
                    className: cn(
                      "flex flex-1 justify-between leading-none",
                      nestLabel ? "items-end" : "items-center"
                    ),
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime68.jsxs)("div", { className: "grid gap-1.5", children: [
                        nestLabel ? tooltipLabel : null,
                        /* @__PURE__ */ (0, import_jsx_runtime68.jsx)("span", { className: "text-muted-foreground", children: itemConfig?.label ?? item.name })
                      ] }),
                      item.value != null && /* @__PURE__ */ (0, import_jsx_runtime68.jsx)("span", { className: "font-mono font-medium text-foreground tabular-nums", children: typeof item.value === "number" ? item.value.toLocaleString() : String(item.value) })
                    ]
                  }
                )
              ] })
            },
            index
          );
        }) })
      ]
    }
  );
}
var ChartLegend = RechartsPrimitive.Legend;
function ChartLegendContent({
  className,
  hideIcon = false,
  payload,
  verticalAlign = "bottom",
  nameKey
}) {
  const { config } = useChart();
  if (!payload?.length) {
    return null;
  }
  return /* @__PURE__ */ (0, import_jsx_runtime68.jsx)(
    "div",
    {
      className: cn(
        "flex items-center justify-center gap-4",
        verticalAlign === "top" ? "pb-3" : "pt-3",
        className
      ),
      children: payload.filter((item) => item.type !== "none").map((item, index) => {
        const key = `${nameKey ?? item.dataKey ?? "value"}`;
        const itemConfig = getPayloadConfigFromPayload(config, item, key);
        return /* @__PURE__ */ (0, import_jsx_runtime68.jsxs)(
          "div",
          {
            className: cn(
              "flex items-center gap-1.5 [&>svg]:h-3 [&>svg]:w-3 [&>svg]:text-muted-foreground"
            ),
            children: [
              itemConfig?.icon && !hideIcon ? /* @__PURE__ */ (0, import_jsx_runtime68.jsx)(itemConfig.icon, {}) : /* @__PURE__ */ (0, import_jsx_runtime68.jsx)(
                "div",
                {
                  className: "h-2 w-2 shrink-0 rounded-[2px]",
                  style: {
                    backgroundColor: item.color
                  }
                }
              ),
              itemConfig?.label
            ]
          },
          index
        );
      })
    }
  );
}
function getPayloadConfigFromPayload(config, payload, key) {
  if (typeof payload !== "object" || payload === null) {
    return void 0;
  }
  const payloadPayload = "payload" in payload && typeof payload.payload === "object" && payload.payload !== null ? payload.payload : void 0;
  let configLabelKey = key;
  if (key in payload && typeof payload[key] === "string") {
    configLabelKey = payload[key];
  } else if (payloadPayload && key in payloadPayload && typeof payloadPayload[key] === "string") {
    configLabelKey = payloadPayload[key];
  }
  return configLabelKey in config ? config[configLabelKey] : config[key];
}

// src/chart-templates.tsx
var React45 = __toESM(require("react"), 1);
var import_recharts = require("recharts");
var import_lucide_react37 = require("lucide-react");
var import_jsx_runtime69 = require("react/jsx-runtime");
var gridStroke = "color-mix(in srgb, var(--border) 65%, transparent)";
var tickFill = "var(--muted-foreground)";
function MetricSparklineCard({
  title,
  icon,
  value,
  trend,
  data,
  accentColor = "var(--chart-1)",
  className,
  onInfoClick
}) {
  const gid = React45.useId().replace(/:/g, "");
  const chartData = data.map((d) => ({ ...d, y: d.y }));
  const trendCls = trend?.direction === "up" ? "text-emerald-600 dark:text-emerald-400" : trend?.direction === "down" ? "text-red-600 dark:text-red-400" : "text-muted-foreground";
  const TrendIcon = trend?.direction === "up" ? import_lucide_react37.ArrowUpRight : trend?.direction === "down" ? import_lucide_react37.ArrowDownRight : import_lucide_react37.Minus;
  return /* @__PURE__ */ (0, import_jsx_runtime69.jsxs)(
    "div",
    {
      className: cn(
        "relative overflow-hidden rounded-xl border border-border bg-card p-5 text-card-foreground",
        elevation.surface,
        className
      ),
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime69.jsxs)("div", { className: "flex items-start justify-between gap-2", children: [
          /* @__PURE__ */ (0, import_jsx_runtime69.jsxs)("div", { className: "flex min-w-0 items-center gap-2", children: [
            icon ? /* @__PURE__ */ (0, import_jsx_runtime69.jsx)("span", { className: "flex shrink-0 text-muted-foreground [&_svg]:size-4", children: icon }) : null,
            /* @__PURE__ */ (0, import_jsx_runtime69.jsx)("span", { className: "truncate text-sm font-semibold text-foreground", children: title })
          ] }),
          onInfoClick ? /* @__PURE__ */ (0, import_jsx_runtime69.jsx)(
            "button",
            {
              type: "button",
              onClick: onInfoClick,
              className: "shrink-0 rounded-md p-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground",
              "aria-label": "More info",
              children: /* @__PURE__ */ (0, import_jsx_runtime69.jsx)(import_lucide_react37.Info, { className: "size-3.5" })
            }
          ) : null
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime69.jsx)("div", { className: "mt-3 text-2xl font-semibold tabular-nums tracking-tight text-foreground", children: value }),
        /* @__PURE__ */ (0, import_jsx_runtime69.jsx)("div", { className: "pointer-events-none absolute bottom-3 right-3 h-14 w-[46%] max-w-[9rem] opacity-95", children: /* @__PURE__ */ (0, import_jsx_runtime69.jsx)(import_recharts.ResponsiveContainer, { width: "100%", height: "100%", children: /* @__PURE__ */ (0, import_jsx_runtime69.jsxs)(import_recharts.AreaChart, { data: chartData, margin: { top: 4, right: 0, left: 0, bottom: 0 }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime69.jsx)("defs", { children: /* @__PURE__ */ (0, import_jsx_runtime69.jsxs)("linearGradient", { id: gid, x1: "0", y1: "0", x2: "0", y2: "1", children: [
            /* @__PURE__ */ (0, import_jsx_runtime69.jsx)("stop", { offset: "0%", stopColor: accentColor, stopOpacity: 0.35 }),
            /* @__PURE__ */ (0, import_jsx_runtime69.jsx)("stop", { offset: "100%", stopColor: accentColor, stopOpacity: 0 })
          ] }) }),
          /* @__PURE__ */ (0, import_jsx_runtime69.jsx)(
            import_recharts.Area,
            {
              type: "monotone",
              dataKey: "y",
              stroke: accentColor,
              strokeWidth: 2,
              fill: `url(#${gid})`,
              isAnimationActive: false
            }
          )
        ] }) }) }),
        trend ? /* @__PURE__ */ (0, import_jsx_runtime69.jsxs)("div", { className: cn("mt-10 flex items-center gap-1 text-xs font-medium", trendCls), children: [
          /* @__PURE__ */ (0, import_jsx_runtime69.jsx)(TrendIcon, { className: "size-3.5 shrink-0", "aria-hidden": true }),
          /* @__PURE__ */ (0, import_jsx_runtime69.jsx)("span", { children: trend.label })
        ] }) : /* @__PURE__ */ (0, import_jsx_runtime69.jsx)("div", { className: "mt-10" })
      ]
    }
  );
}
function DashboardAreaChartTemplate({
  title,
  tabs,
  activeTabId,
  onTabChange,
  headline,
  delta,
  data,
  xKey,
  areaKey,
  compareLineKey,
  height = 220,
  formatYAxis = (v) => v >= 1e6 ? `${(v / 1e6).toFixed(1)}L` : v >= 1e3 ? `${(v / 1e3).toFixed(0)}K` : `${v}`,
  footer,
  className
}) {
  const areaGid = React45.useId().replace(/:/g, "");
  return /* @__PURE__ */ (0, import_jsx_runtime69.jsxs)("div", { className: cn("rounded-xl border border-border bg-card text-card-foreground", elevation.surface, className), children: [
    /* @__PURE__ */ (0, import_jsx_runtime69.jsxs)("div", { className: "flex flex-col gap-4 border-b border-border px-5 pt-4 pb-3 sm:flex-row sm:items-start sm:justify-between", children: [
      /* @__PURE__ */ (0, import_jsx_runtime69.jsx)("h3", { className: "text-sm font-semibold text-foreground", children: title }),
      /* @__PURE__ */ (0, import_jsx_runtime69.jsx)("div", { className: "flex flex-wrap gap-1 rounded-lg border border-border bg-muted/30 p-0.5", children: tabs.map((t) => /* @__PURE__ */ (0, import_jsx_runtime69.jsx)(
        "button",
        {
          type: "button",
          onClick: () => onTabChange(t.id),
          className: cn(
            "rounded-md px-2.5 py-1 text-[11px] font-medium transition-colors",
            activeTabId === t.id ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"
          ),
          children: t.label
        },
        t.id
      )) })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime69.jsxs)("div", { className: "px-5 pt-4", children: [
      /* @__PURE__ */ (0, import_jsx_runtime69.jsx)("div", { className: "text-2xl font-semibold tabular-nums tracking-tight text-foreground", children: headline }),
      delta ? /* @__PURE__ */ (0, import_jsx_runtime69.jsx)("div", { className: "mt-1 text-sm", children: delta }) : null
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime69.jsx)("div", { className: "px-3 pb-2 pt-2", style: { height }, children: /* @__PURE__ */ (0, import_jsx_runtime69.jsx)(import_recharts.ResponsiveContainer, { width: "100%", height: "100%", children: /* @__PURE__ */ (0, import_jsx_runtime69.jsxs)(import_recharts.AreaChart, { data, margin: { top: 8, right: 12, left: 0, bottom: 0 }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime69.jsx)("defs", { children: /* @__PURE__ */ (0, import_jsx_runtime69.jsxs)("linearGradient", { id: areaGid, x1: "0", y1: "0", x2: "0", y2: "1", children: [
        /* @__PURE__ */ (0, import_jsx_runtime69.jsx)("stop", { offset: "0%", stopColor: "var(--chart-1)", stopOpacity: 0.35 }),
        /* @__PURE__ */ (0, import_jsx_runtime69.jsx)("stop", { offset: "100%", stopColor: "var(--chart-1)", stopOpacity: 0.02 })
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime69.jsx)(import_recharts.CartesianGrid, { strokeDasharray: "3 3", stroke: gridStroke, vertical: false }),
      /* @__PURE__ */ (0, import_jsx_runtime69.jsx)(
        import_recharts.XAxis,
        {
          dataKey: xKey,
          axisLine: false,
          tickLine: false,
          tick: { fontSize: 10, fill: tickFill },
          interval: "preserveStartEnd"
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime69.jsx)(
        import_recharts.YAxis,
        {
          axisLine: false,
          tickLine: false,
          tick: { fontSize: 10, fill: tickFill },
          tickFormatter: formatYAxis,
          width: 44
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime69.jsx)(
        import_recharts.Tooltip,
        {
          contentStyle: {
            borderRadius: 10,
            border: "1px solid var(--border)",
            fontSize: 12,
            background: "var(--popover)",
            color: "var(--popover-foreground)"
          }
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime69.jsx)(
        import_recharts.Area,
        {
          type: "monotone",
          dataKey: areaKey,
          stroke: "var(--chart-1)",
          strokeWidth: 2,
          fill: `url(#${areaGid})`
        }
      ),
      compareLineKey ? /* @__PURE__ */ (0, import_jsx_runtime69.jsx)(
        import_recharts.Line,
        {
          type: "monotone",
          dataKey: compareLineKey,
          stroke: "var(--muted-foreground)",
          strokeWidth: 1.5,
          strokeDasharray: "4 4",
          dot: false
        }
      ) : null
    ] }) }) }),
    footer ? /* @__PURE__ */ (0, import_jsx_runtime69.jsxs)(import_jsx_runtime69.Fragment, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime69.jsx)(Separator, {}),
      /* @__PURE__ */ (0, import_jsx_runtime69.jsx)("div", { className: "px-5 py-3", children: footer })
    ] }) : null
  ] });
}
function GroupedBarChartTemplate({
  title,
  subtitle,
  data,
  xKey,
  series,
  height = 200,
  formatYAxis = (v) => v >= 1e6 ? `${(v / 1e6).toFixed(1)}M` : v >= 1e3 ? `${(v / 1e3).toFixed(0)}K` : `${v}`,
  className
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime69.jsxs)("div", { className: cn("rounded-xl border border-border bg-card px-5 pt-4 pb-3 text-card-foreground", elevation.surface, className), children: [
    /* @__PURE__ */ (0, import_jsx_runtime69.jsxs)("div", { className: "mb-3 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between", children: [
      /* @__PURE__ */ (0, import_jsx_runtime69.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime69.jsx)("h3", { className: "text-sm font-semibold text-foreground", children: title }),
        subtitle ? /* @__PURE__ */ (0, import_jsx_runtime69.jsx)("p", { className: "mt-0.5 text-xs text-muted-foreground", children: subtitle }) : null
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime69.jsx)("div", { className: "flex flex-wrap items-center gap-4", children: series.map((s) => /* @__PURE__ */ (0, import_jsx_runtime69.jsxs)("div", { className: "flex items-center gap-1.5", children: [
        /* @__PURE__ */ (0, import_jsx_runtime69.jsx)("div", { className: "size-2.5 rounded-sm", style: { background: s.color } }),
        /* @__PURE__ */ (0, import_jsx_runtime69.jsx)("span", { className: "text-[11px] font-medium text-muted-foreground", children: s.label })
      ] }, s.key)) })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime69.jsx)("div", { style: { height }, children: /* @__PURE__ */ (0, import_jsx_runtime69.jsx)(import_recharts.ResponsiveContainer, { width: "100%", height: "100%", children: /* @__PURE__ */ (0, import_jsx_runtime69.jsxs)(import_recharts.BarChart, { data, barCategoryGap: "22%", barGap: 4, children: [
      /* @__PURE__ */ (0, import_jsx_runtime69.jsx)(import_recharts.CartesianGrid, { strokeDasharray: "3 3", stroke: gridStroke, vertical: false }),
      /* @__PURE__ */ (0, import_jsx_runtime69.jsx)(import_recharts.XAxis, { dataKey: xKey, axisLine: false, tickLine: false, tick: { fontSize: 11, fill: tickFill } }),
      /* @__PURE__ */ (0, import_jsx_runtime69.jsx)(
        import_recharts.YAxis,
        {
          axisLine: false,
          tickLine: false,
          tick: { fontSize: 11, fill: tickFill },
          tickFormatter: formatYAxis,
          width: 40
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime69.jsx)(
        import_recharts.Tooltip,
        {
          contentStyle: {
            borderRadius: 10,
            border: "1px solid var(--border)",
            fontSize: 12,
            background: "var(--popover)"
          }
        }
      ),
      series.map((s) => /* @__PURE__ */ (0, import_jsx_runtime69.jsx)(import_recharts.Bar, { dataKey: s.key, name: s.label, fill: s.color, radius: [5, 5, 0, 0], maxBarSize: 36 }, s.key))
    ] }) }) })
  ] });
}
function RankedBarListTemplate({
  title,
  subtitle,
  headerRight,
  items,
  barFrom = "var(--chart-1)",
  barTo = "var(--chart-3)",
  className
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime69.jsxs)("div", { className: cn("rounded-xl border border-border bg-card p-5 text-card-foreground", elevation.surface, className), children: [
    /* @__PURE__ */ (0, import_jsx_runtime69.jsxs)("div", { className: "mb-4 flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between", children: [
      /* @__PURE__ */ (0, import_jsx_runtime69.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime69.jsx)("h3", { className: "text-sm font-semibold text-foreground", children: title }),
        subtitle ? /* @__PURE__ */ (0, import_jsx_runtime69.jsx)("p", { className: "mt-0.5 text-xs text-muted-foreground", children: subtitle }) : null
      ] }),
      headerRight ? /* @__PURE__ */ (0, import_jsx_runtime69.jsx)("div", { className: "shrink-0", children: headerRight }) : null
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime69.jsx)("ul", { className: "space-y-3", children: items.map((row) => /* @__PURE__ */ (0, import_jsx_runtime69.jsxs)("li", { className: "flex items-center gap-3 text-sm", children: [
      /* @__PURE__ */ (0, import_jsx_runtime69.jsxs)("div", { className: "flex min-w-0 flex-1 items-center gap-2", children: [
        row.leading ? /* @__PURE__ */ (0, import_jsx_runtime69.jsx)("span", { className: "shrink-0 text-muted-foreground", children: row.leading }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime69.jsx)("span", { className: "truncate font-medium text-foreground", children: row.label })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime69.jsx)("div", { className: "relative hidden h-2 w-[min(40%,9rem)] overflow-hidden rounded-full bg-muted sm:block", children: /* @__PURE__ */ (0, import_jsx_runtime69.jsx)(
        "div",
        {
          className: "absolute inset-y-0 left-0 rounded-full",
          style: {
            width: `${Math.min(100, Math.max(0, row.percent))}%`,
            background: `linear-gradient(90deg, ${barFrom}, ${barTo})`
          }
        }
      ) }),
      /* @__PURE__ */ (0, import_jsx_runtime69.jsx)("span", { className: "w-14 shrink-0 text-right text-xs font-semibold tabular-nums text-foreground", children: row.value })
    ] }, row.id)) })
  ] });
}
function CategoryBarChartTemplate({
  title,
  subtitle,
  data,
  valueLabel = "Share",
  barColor = "var(--chart-1)",
  height = 200,
  className
}) {
  const chartData = data.map((d) => ({ name: d.category, v: d.value }));
  return /* @__PURE__ */ (0, import_jsx_runtime69.jsxs)("div", { className: cn("rounded-xl border border-border bg-card px-5 pt-4 pb-3 text-card-foreground", elevation.surface, className), children: [
    /* @__PURE__ */ (0, import_jsx_runtime69.jsxs)("div", { className: "mb-3", children: [
      /* @__PURE__ */ (0, import_jsx_runtime69.jsx)("h3", { className: "text-sm font-semibold text-foreground", children: title }),
      subtitle ? /* @__PURE__ */ (0, import_jsx_runtime69.jsx)("p", { className: "mt-0.5 text-xs text-muted-foreground", children: subtitle }) : null
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime69.jsx)("div", { style: { height }, children: /* @__PURE__ */ (0, import_jsx_runtime69.jsx)(import_recharts.ResponsiveContainer, { width: "100%", height: "100%", children: /* @__PURE__ */ (0, import_jsx_runtime69.jsxs)(import_recharts.BarChart, { data: chartData, barCategoryGap: "28%", children: [
      /* @__PURE__ */ (0, import_jsx_runtime69.jsx)(import_recharts.CartesianGrid, { strokeDasharray: "3 3", stroke: gridStroke, vertical: false }),
      /* @__PURE__ */ (0, import_jsx_runtime69.jsx)(import_recharts.XAxis, { dataKey: "name", axisLine: false, tickLine: false, tick: { fontSize: 11, fill: tickFill } }),
      /* @__PURE__ */ (0, import_jsx_runtime69.jsx)(
        import_recharts.YAxis,
        {
          axisLine: false,
          tickLine: false,
          tick: { fontSize: 11, fill: tickFill },
          tickFormatter: (v) => `${v}%`,
          domain: [0, "dataMax + 5"],
          width: 36
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime69.jsx)(
        import_recharts.Tooltip,
        {
          formatter: (value) => [`${value ?? 0}%`, valueLabel],
          contentStyle: {
            borderRadius: 10,
            border: "1px solid var(--border)",
            fontSize: 12,
            background: "var(--popover)"
          }
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime69.jsx)(import_recharts.Bar, { dataKey: "v", fill: barColor, radius: [6, 6, 0, 0], maxBarSize: 48 })
    ] }) }) })
  ] });
}
function MiniSparklineChartCard({
  title,
  value,
  data,
  accentColor = "var(--chart-4)",
  height = 100,
  stats,
  className
}) {
  const gid = React45.useId().replace(/:/g, "");
  const hasCompare = data.some((d) => d.compare != null);
  return /* @__PURE__ */ (0, import_jsx_runtime69.jsxs)("div", { className: cn("rounded-xl border border-border bg-card p-5 text-card-foreground", elevation.surface, className), children: [
    /* @__PURE__ */ (0, import_jsx_runtime69.jsx)("h3", { className: "text-sm font-semibold text-foreground", children: title }),
    /* @__PURE__ */ (0, import_jsx_runtime69.jsx)("div", { className: "mt-2 text-2xl font-semibold tabular-nums", children: value }),
    /* @__PURE__ */ (0, import_jsx_runtime69.jsx)("div", { className: "mt-2", style: { height }, children: /* @__PURE__ */ (0, import_jsx_runtime69.jsx)(import_recharts.ResponsiveContainer, { width: "100%", height: "100%", children: /* @__PURE__ */ (0, import_jsx_runtime69.jsxs)(import_recharts.AreaChart, { data, margin: { top: 4, right: 8, left: 0, bottom: 0 }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime69.jsx)("defs", { children: /* @__PURE__ */ (0, import_jsx_runtime69.jsxs)("linearGradient", { id: gid, x1: "0", y1: "0", x2: "0", y2: "1", children: [
        /* @__PURE__ */ (0, import_jsx_runtime69.jsx)("stop", { offset: "0%", stopColor: accentColor, stopOpacity: 0.3 }),
        /* @__PURE__ */ (0, import_jsx_runtime69.jsx)("stop", { offset: "100%", stopColor: accentColor, stopOpacity: 0 })
      ] }) }),
      /* @__PURE__ */ (0, import_jsx_runtime69.jsx)(import_recharts.XAxis, { dataKey: "x", hide: true }),
      /* @__PURE__ */ (0, import_jsx_runtime69.jsx)(import_recharts.YAxis, { hide: true, domain: ["dataMin - 1", "dataMax + 1"] }),
      /* @__PURE__ */ (0, import_jsx_runtime69.jsx)(import_recharts.Area, { type: "monotone", dataKey: "y", stroke: accentColor, strokeWidth: 2, fill: `url(#${gid})` }),
      hasCompare ? /* @__PURE__ */ (0, import_jsx_runtime69.jsx)(
        import_recharts.Line,
        {
          type: "monotone",
          dataKey: "compare",
          stroke: "var(--muted-foreground)",
          strokeWidth: 1.5,
          strokeDasharray: "4 4",
          dot: false,
          connectNulls: true
        }
      ) : null
    ] }) }) }),
    /* @__PURE__ */ (0, import_jsx_runtime69.jsx)("div", { className: "mt-3 flex flex-wrap gap-x-4 gap-y-2 border-t border-border pt-3 text-[11px]", children: stats.map((s) => /* @__PURE__ */ (0, import_jsx_runtime69.jsxs)("div", { className: "flex items-center gap-1.5", children: [
      s.dotClassName ? /* @__PURE__ */ (0, import_jsx_runtime69.jsx)("span", { className: cn("size-1.5 rounded-full", s.dotClassName) }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime69.jsx)("span", { className: "text-muted-foreground", children: s.label }),
      /* @__PURE__ */ (0, import_jsx_runtime69.jsx)("span", { className: "font-semibold tabular-nums text-foreground", children: s.value })
    ] }, s.label)) })
  ] });
}
var toneCls = {
  default: "text-foreground",
  warning: "text-amber-600 dark:text-amber-400",
  danger: "text-red-600 dark:text-red-400"
};
function AttentionListTemplate({ title, items, className }) {
  return /* @__PURE__ */ (0, import_jsx_runtime69.jsxs)("div", { className: cn("rounded-xl border border-border bg-card p-5 text-card-foreground", elevation.surface, className), children: [
    /* @__PURE__ */ (0, import_jsx_runtime69.jsx)("h3", { className: "text-sm font-semibold text-foreground", children: title }),
    /* @__PURE__ */ (0, import_jsx_runtime69.jsx)("ul", { className: "mt-4 space-y-4", children: items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime69.jsxs)(
      "li",
      {
        className: "flex flex-col gap-3 border-b border-border/60 pb-4 last:border-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime69.jsxs)("div", { className: "min-w-0 space-y-0.5", children: [
            /* @__PURE__ */ (0, import_jsx_runtime69.jsx)("p", { className: "text-sm font-semibold text-foreground", children: item.title }),
            /* @__PURE__ */ (0, import_jsx_runtime69.jsx)("p", { className: cn("text-lg font-semibold tabular-nums", toneCls[item.valueTone ?? "default"]), children: item.value }),
            item.meta ? /* @__PURE__ */ (0, import_jsx_runtime69.jsx)("p", { className: "text-xs text-muted-foreground", children: item.meta }) : null
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime69.jsxs)(
            Button,
            {
              type: "button",
              variant: "outline",
              size: "md",
              className: "shrink-0 gap-1.5",
              onClick: item.onAction,
              children: [
                item.actionLabel,
                /* @__PURE__ */ (0, import_jsx_runtime69.jsx)(import_lucide_react37.ExternalLink, { className: "size-3.5 opacity-70", "aria-hidden": true })
              ]
            }
          )
        ]
      },
      item.id
    )) })
  ] });
}

// src/sonner.tsx
var import_next_themes = require("next-themes");
var import_sonner3 = require("sonner");
var import_react18 = require("react");
var import_sonner4 = require("sonner");
var import_jsx_runtime70 = require("react/jsx-runtime");
function Toaster({ theme, ...props }) {
  const { resolvedTheme } = (0, import_next_themes.useTheme)();
  const [mounted, setMounted] = (0, import_react18.useState)(false);
  (0, import_react18.useEffect)(() => setMounted(true), []);
  const resolved = theme ?? (mounted && resolvedTheme === "dark" ? "dark" : "light");
  return /* @__PURE__ */ (0, import_jsx_runtime70.jsx)(
    import_sonner3.Toaster,
    {
      theme: resolved,
      position: "bottom-right",
      toastOptions: {
        classNames: {
          toast: `bg-[var(--popover)] text-[var(--popover-foreground)] border-[var(--border)] ${elevation.popover} rounded-[10px] text-[13px]`,
          description: "text-[var(--muted-foreground)]"
        }
      },
      ...props
    }
  );
}

// src/inline-edit.tsx
var React46 = __toESM(require("react"), 1);
var import_lucide_react38 = require("lucide-react");
var import_jsx_runtime71 = require("react/jsx-runtime");
var InlineEdit = React46.forwardRef(
  ({
    value,
    onConfirm,
    placeholder = "Click to edit\u2026",
    multiline = false,
    disabled = false,
    showButtons = false,
    readClassName,
    inputClassName
  }, ref) => {
    const [editing, setEditing] = React46.useState(false);
    const [draft, setDraft] = React46.useState(value);
    const [hovered, setHovered] = React46.useState(false);
    const inputRef = React46.useRef(null);
    React46.useEffect(() => {
      if (!editing) setDraft(value);
    }, [value, editing]);
    React46.useEffect(() => {
      if (editing) {
        inputRef.current?.focus();
        if (inputRef.current) {
          const el = inputRef.current;
          const len = el.value.length;
          el.setSelectionRange(len, len);
        }
      }
    }, [editing]);
    const confirm = React46.useCallback(() => {
      setEditing(false);
      if (draft !== value) onConfirm(draft);
    }, [draft, value, onConfirm]);
    const cancel = React46.useCallback(() => {
      setEditing(false);
      setDraft(value);
    }, [value]);
    const handleKeyDown = React46.useCallback(
      (e) => {
        if (e.key === "Enter" && !multiline) {
          e.preventDefault();
          confirm();
        } else if (e.key === "Escape") {
          e.preventDefault();
          cancel();
        }
      },
      [confirm, cancel, multiline]
    );
    const handleBlur = React46.useCallback(
      (e) => {
        if (showButtons) {
          const related = e.relatedTarget;
          const container = e.currentTarget.closest(
            "[data-inline-edit]"
          );
          if (container && related && container.contains(related)) return;
        }
        confirm();
      },
      [confirm, showButtons]
    );
    const startEditing = () => {
      if (disabled) return;
      setEditing(true);
    };
    const sharedInputClass = cn(
      "w-full rounded-md border border-border bg-card px-2 py-1 text-[15px] leading-tight text-foreground",
      elevation.field,
      "placeholder:text-muted-foreground",
      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/35",
      "transition-colors duration-pg-fast ease-pg-standard",
      "disabled:cursor-not-allowed disabled:opacity-50",
      inputClassName
    );
    return /* @__PURE__ */ (0, import_jsx_runtime71.jsx)("div", { ref, "data-inline-edit": "", className: "relative inline-flex flex-col gap-1 max-w-full", children: editing ? /* @__PURE__ */ (0, import_jsx_runtime71.jsxs)(import_jsx_runtime71.Fragment, { children: [
      multiline ? /* @__PURE__ */ (0, import_jsx_runtime71.jsx)(
        "textarea",
        {
          ref: inputRef,
          value: draft,
          onChange: (e) => setDraft(e.target.value),
          onKeyDown: handleKeyDown,
          onBlur: handleBlur,
          placeholder,
          rows: 3,
          className: cn(sharedInputClass, "resize-none leading-relaxed py-1.5")
        }
      ) : /* @__PURE__ */ (0, import_jsx_runtime71.jsx)(
        "input",
        {
          ref: inputRef,
          type: "text",
          value: draft,
          onChange: (e) => setDraft(e.target.value),
          onKeyDown: handleKeyDown,
          onBlur: handleBlur,
          placeholder,
          className: sharedInputClass
        }
      ),
      showButtons && /* @__PURE__ */ (0, import_jsx_runtime71.jsxs)("div", { className: "flex items-center gap-1", children: [
        /* @__PURE__ */ (0, import_jsx_runtime71.jsx)(
          "button",
          {
            type: "button",
            onMouseDown: (e) => {
              e.preventDefault();
              confirm();
            },
            className: cn(
              "inline-flex items-center justify-center rounded-md p-1",
              "text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-950/40",
              "transition-colors duration-pg-fast ease-pg-standard",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/35"
            ),
            "aria-label": "Confirm",
            children: /* @__PURE__ */ (0, import_jsx_runtime71.jsx)(import_lucide_react38.Check, { className: "size-3.5" })
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime71.jsx)(
          "button",
          {
            type: "button",
            onMouseDown: (e) => {
              e.preventDefault();
              cancel();
            },
            className: cn(
              "inline-flex items-center justify-center rounded-md p-1",
              "text-destructive hover:bg-destructive/10",
              "transition-colors duration-pg-fast ease-pg-standard",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/35"
            ),
            "aria-label": "Cancel",
            children: /* @__PURE__ */ (0, import_jsx_runtime71.jsx)(import_lucide_react38.X, { className: "size-3.5" })
          }
        )
      ] })
    ] }) : /* @__PURE__ */ (0, import_jsx_runtime71.jsxs)(
      "span",
      {
        role: "button",
        tabIndex: disabled ? -1 : 0,
        "aria-label": value || placeholder,
        onMouseEnter: () => setHovered(true),
        onMouseLeave: () => setHovered(false),
        onClick: startEditing,
        onKeyDown: (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            startEditing();
          }
        },
        className: cn(
          "inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-[15px] leading-tight",
          "transition-colors duration-pg-fast ease-pg-standard",
          !disabled && "hover:bg-muted cursor-text",
          disabled && "cursor-not-allowed opacity-50",
          readClassName
        ),
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime71.jsx)("span", { className: cn(!value && "text-muted-foreground"), children: value || placeholder }),
          !disabled && /* @__PURE__ */ (0, import_jsx_runtime71.jsx)(
            import_lucide_react38.Pencil,
            {
              className: cn(
                "size-3.5 shrink-0 text-muted-foreground transition-opacity duration-pg-fast ease-pg-standard",
                hovered ? "opacity-100" : "opacity-0"
              ),
              "aria-hidden": true
            }
          )
        ]
      }
    ) });
  }
);
InlineEdit.displayName = "InlineEdit";

// src/inline-dialog.tsx
var React47 = __toESM(require("react"), 1);
var PopoverPrimitive4 = __toESM(require("@radix-ui/react-popover"), 1);
var import_lucide_react39 = require("lucide-react");
var import_jsx_runtime72 = require("react/jsx-runtime");
var InlineDialog = PopoverPrimitive4.Root;
InlineDialog.displayName = "InlineDialog";
var InlineDialogTrigger = PopoverPrimitive4.Trigger;
InlineDialogTrigger.displayName = "InlineDialogTrigger";
function getArrowClasses(side) {
  const base = "absolute size-2 bg-card border border-border pointer-events-none";
  switch (side) {
    case "top":
      return cn(
        base,
        "bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 rotate-45",
        "border-t-0 border-l-0"
      );
    case "bottom":
      return cn(
        base,
        "top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 rotate-45",
        "border-b-0 border-r-0"
      );
    case "left":
      return cn(
        base,
        "right-0 top-1/2 -translate-y-1/2 translate-x-1/2 rotate-45",
        "border-t-0 border-l-0"
      );
    case "right":
      return cn(
        base,
        "left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 rotate-45",
        "border-b-0 border-r-0"
      );
  }
}
var InlineDialogContent = React47.forwardRef(
  ({
    className,
    side = "bottom",
    sideOffset = 8,
    hideClose = false,
    children,
    ...props
  }, ref) => /* @__PURE__ */ (0, import_jsx_runtime72.jsx)(PopoverPrimitive4.Portal, { children: /* @__PURE__ */ (0, import_jsx_runtime72.jsx)(ScrollLockTakeover, { children: /* @__PURE__ */ (0, import_jsx_runtime72.jsxs)(
    PopoverPrimitive4.Content,
    {
      ref,
      side,
      sideOffset,
      className: cn(
        // Base card
        "relative z-[120] max-w-xs overflow-visible",
        "rounded-xl border border-border bg-card p-4 text-foreground",
        elevation.popover,
        // Animation
        "data-[state=open]:opacity-100 data-[state=closed]:opacity-0",
        "transition-opacity duration-pg-fast ease-pg-standard",
        "outline-none",
        className
      ),
      ...props,
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime72.jsx)("span", { className: getArrowClasses(side), "aria-hidden": "true" }),
        !hideClose && /* @__PURE__ */ (0, import_jsx_runtime72.jsx)(
          PopoverPrimitive4.Close,
          {
            className: cn(
              "absolute right-2 top-2 z-10",
              "inline-flex size-6 items-center justify-center rounded-md",
              "text-muted-foreground hover:text-foreground",
              "transition-colors duration-pg-fast ease-pg-standard",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/35",
              "disabled:cursor-not-allowed disabled:opacity-50"
            ),
            "aria-label": "Close",
            children: /* @__PURE__ */ (0, import_jsx_runtime72.jsx)(import_lucide_react39.X, { className: "size-3.5" })
          }
        ),
        children
      ]
    }
  ) }) })
);
InlineDialogContent.displayName = "InlineDialogContent";

// src/flag.tsx
var React48 = __toESM(require("react"), 1);
var import_lucide_react40 = require("lucide-react");
var import_jsx_runtime73 = require("react/jsx-runtime");
var DEFAULT_AUTO_DISMISS = 8e3;
var variantBorder = {
  info: "border-l-blue-500",
  success: "border-l-green-500",
  warning: "border-l-amber-500",
  error: "border-l-red-500"
};
var variantProgressBar = {
  info: "bg-blue-500",
  success: "bg-green-500",
  warning: "bg-amber-500",
  error: "bg-red-500"
};
var variantIconColor = {
  info: "text-blue-500",
  success: "text-green-500",
  warning: "text-amber-500",
  error: "text-red-500"
};
var defaultIcons = {
  info: import_lucide_react40.Info,
  success: import_lucide_react40.CheckCircle2,
  warning: import_lucide_react40.AlertTriangle,
  error: import_lucide_react40.XCircle
};
var Flag = React48.forwardRef(
  ({
    className,
    title,
    description,
    variant = "info",
    icon,
    onDismiss,
    autoDismiss = DEFAULT_AUTO_DISMISS,
    actions,
    ...props
  }, ref) => {
    const [progress, setProgress] = React48.useState(100);
    const pausedRef = React48.useRef(false);
    const startTimeRef = React48.useRef(null);
    const elapsedRef = React48.useRef(0);
    const rafRef = React48.useRef(null);
    const duration = autoDismiss === false ? null : autoDismiss;
    React48.useEffect(() => {
      if (duration === null) return;
      const tick = (now) => {
        if (pausedRef.current) {
          startTimeRef.current = now;
          rafRef.current = requestAnimationFrame(tick);
          return;
        }
        if (startTimeRef.current === null) startTimeRef.current = now;
        elapsedRef.current += now - startTimeRef.current;
        startTimeRef.current = now;
        const remaining = Math.max(0, duration - elapsedRef.current);
        const pct = remaining / duration * 100;
        setProgress(pct);
        if (remaining <= 0) {
          onDismiss?.();
          return;
        }
        rafRef.current = requestAnimationFrame(tick);
      };
      rafRef.current = requestAnimationFrame(tick);
      return () => {
        if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      };
    }, [duration]);
    const handleMouseEnter = () => {
      pausedRef.current = true;
    };
    const handleMouseLeave = () => {
      pausedRef.current = false;
      startTimeRef.current = null;
    };
    const DefaultIcon = defaultIcons[variant];
    const renderedIcon = icon ?? /* @__PURE__ */ (0, import_jsx_runtime73.jsx)(DefaultIcon, { className: cn("size-4 shrink-0 mt-0.5", variantIconColor[variant]), "aria-hidden": true });
    return /* @__PURE__ */ (0, import_jsx_runtime73.jsxs)(
      "div",
      {
        ref,
        role: "alert",
        "aria-live": "assertive",
        "aria-atomic": "true",
        onMouseEnter: handleMouseEnter,
        onMouseLeave: handleMouseLeave,
        className: cn(
          "relative w-80 overflow-hidden rounded-xl border border-border bg-card",
          elevation.popover,
          "border-l-4",
          variantBorder[variant],
          className
        ),
        ...props,
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime73.jsxs)("div", { className: "flex gap-3 p-4 pr-10", children: [
            renderedIcon,
            /* @__PURE__ */ (0, import_jsx_runtime73.jsxs)("div", { className: "flex-1 min-w-0", children: [
              /* @__PURE__ */ (0, import_jsx_runtime73.jsx)("p", { className: "text-sm font-semibold text-card-foreground leading-snug", children: title }),
              description && /* @__PURE__ */ (0, import_jsx_runtime73.jsx)("p", { className: "mt-1 text-sm text-muted-foreground leading-relaxed", children: description }),
              actions && actions.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime73.jsx)("div", { className: "mt-3 flex flex-wrap gap-2", children: actions.map((action) => /* @__PURE__ */ (0, import_jsx_runtime73.jsx)(
                "button",
                {
                  type: "button",
                  onClick: action.onClick,
                  className: "text-xs font-medium text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded",
                  children: action.label
                },
                action.label
              )) })
            ] })
          ] }),
          onDismiss && /* @__PURE__ */ (0, import_jsx_runtime73.jsx)(
            "button",
            {
              type: "button",
              "aria-label": "Dismiss notification",
              onClick: onDismiss,
              className: "absolute top-3 right-3 rounded p-0.5 text-muted-foreground hover:text-foreground hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              children: /* @__PURE__ */ (0, import_jsx_runtime73.jsx)(import_lucide_react40.X, { className: "size-3.5", "aria-hidden": true })
            }
          ),
          duration !== null && /* @__PURE__ */ (0, import_jsx_runtime73.jsx)("div", { className: "absolute bottom-0 left-0 right-0 h-0.5 bg-muted", children: /* @__PURE__ */ (0, import_jsx_runtime73.jsx)(
            "div",
            {
              className: cn("h-full transition-none", variantProgressBar[variant]),
              style: { width: `${progress}%` }
            }
          ) })
        ]
      }
    );
  }
);
Flag.displayName = "Flag";
var positionClasses = {
  "bottom-right": "bottom-4 right-4 flex-col-reverse",
  "bottom-left": "bottom-4 left-4 flex-col-reverse",
  "top-right": "top-4 right-4 flex-col",
  "top-left": "top-4 left-4 flex-col"
};
var FlagGroup = React48.forwardRef(
  ({ className, position = "bottom-right", children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime73.jsx)(
    "div",
    {
      ref,
      className: cn(
        "fixed z-50 flex gap-2",
        positionClasses[position],
        className
      ),
      ...props,
      children
    }
  )
);
FlagGroup.displayName = "FlagGroup";
function useFlagGroup() {
  const [flags, setFlags] = React48.useState([]);
  const removeFlag = React48.useCallback((id) => {
    setFlags((prev) => prev.filter((f) => f.id !== id));
  }, []);
  const addFlag = React48.useCallback(
    (flag) => {
      const id = flag.id ?? `flag-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setFlags((prev) => [...prev, { ...flag, id, onDismiss: () => removeFlag(id) }]);
      return id;
    },
    [removeFlag]
  );
  const clearAll = React48.useCallback(() => {
    setFlags([]);
  }, []);
  return { flags, addFlag, removeFlag, clearAll };
}

// src/responsive.tsx
var React49 = __toESM(require("react"), 1);
var import_jsx_runtime74 = require("react/jsx-runtime");
var BREAKPOINT_ORDER = ["sm", "md", "lg", "xl", "2xl"];
var BREAKPOINT_MIN_WIDTH = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  "2xl": 1536
};
function bpIndex(bp) {
  return BREAKPOINT_ORDER.indexOf(bp);
}
var DISPLAY_ABOVE_CLASS = {
  sm: {
    block: "sm:block",
    flex: "sm:flex",
    inline: "sm:inline",
    "inline-block": "sm:inline-block",
    grid: "sm:grid",
    "inline-flex": "sm:inline-flex"
  },
  md: {
    block: "md:block",
    flex: "md:flex",
    inline: "md:inline",
    "inline-block": "md:inline-block",
    grid: "md:grid",
    "inline-flex": "md:inline-flex"
  },
  lg: {
    block: "lg:block",
    flex: "lg:flex",
    inline: "lg:inline",
    "inline-block": "lg:inline-block",
    grid: "lg:grid",
    "inline-flex": "lg:inline-flex"
  },
  xl: {
    block: "xl:block",
    flex: "xl:flex",
    inline: "xl:inline",
    "inline-block": "xl:inline-block",
    grid: "xl:grid",
    "inline-flex": "xl:inline-flex"
  },
  "2xl": {
    block: "2xl:block",
    flex: "2xl:flex",
    inline: "2xl:inline",
    "inline-block": "2xl:inline-block",
    grid: "2xl:grid",
    "inline-flex": "2xl:inline-flex"
  }
};
var HIDDEN_ABOVE_CLASS = {
  sm: "sm:hidden",
  md: "md:hidden",
  lg: "lg:hidden",
  xl: "xl:hidden",
  "2xl": "2xl:hidden"
};
var Show = React49.forwardRef(
  ({
    above,
    below,
    as: Tag2 = "div",
    display = "block",
    className,
    children,
    ...props
  }, ref) => {
    let visibilityClass;
    if (above) {
      visibilityClass = cn("hidden", DISPLAY_ABOVE_CLASS[above][display]);
    } else if (below) {
      visibilityClass = HIDDEN_ABOVE_CLASS[below];
    } else {
      visibilityClass = "";
    }
    return /* @__PURE__ */ (0, import_jsx_runtime74.jsx)(
      Tag2,
      {
        ref,
        className: cn(visibilityClass, className),
        ...props,
        children
      }
    );
  }
);
Show.displayName = "Show";
var Hide = React49.forwardRef(
  ({
    above,
    below,
    as: Tag2 = "div",
    display = "block",
    className,
    children,
    ...props
  }, ref) => {
    let visibilityClass;
    if (above) {
      visibilityClass = HIDDEN_ABOVE_CLASS[above];
    } else if (below) {
      visibilityClass = cn("hidden", DISPLAY_ABOVE_CLASS[below][display]);
    } else {
      visibilityClass = "";
    }
    return /* @__PURE__ */ (0, import_jsx_runtime74.jsx)(
      Tag2,
      {
        ref,
        className: cn(visibilityClass, className),
        ...props,
        children
      }
    );
  }
);
Hide.displayName = "Hide";
function getActiveBreakpoint() {
  if (typeof window === "undefined") return null;
  for (let i = BREAKPOINT_ORDER.length - 1; i >= 0; i--) {
    const bp = BREAKPOINT_ORDER[i];
    if (window.matchMedia(`(min-width: ${BREAKPOINT_MIN_WIDTH[bp]}px)`).matches) {
      return bp;
    }
  }
  return null;
}
function useBreakpoint() {
  const [breakpoint, setBreakpoint] = React49.useState(
    () => getActiveBreakpoint()
  );
  React49.useEffect(() => {
    if (typeof window === "undefined") return;
    const queries = BREAKPOINT_ORDER.map(
      (bp) => window.matchMedia(`(min-width: ${BREAKPOINT_MIN_WIDTH[bp]}px)`)
    );
    function handleChange() {
      setBreakpoint(getActiveBreakpoint());
    }
    queries.forEach((mql) => mql.addEventListener("change", handleChange));
    handleChange();
    return () => {
      queries.forEach((mql) => mql.removeEventListener("change", handleChange));
    };
  }, []);
  const isAbove = React49.useCallback(
    (bp) => {
      if (breakpoint === null) return false;
      return bpIndex(breakpoint) >= bpIndex(bp);
    },
    [breakpoint]
  );
  const isBelow = React49.useCallback(
    (bp) => {
      if (breakpoint === null) return true;
      return bpIndex(breakpoint) < bpIndex(bp);
    },
    [breakpoint]
  );
  return {
    breakpoint,
    isAbove,
    isBelow,
    isMobile: breakpoint === null,
    isTablet: breakpoint === "md",
    isDesktop: breakpoint !== null && bpIndex(breakpoint) >= bpIndex("lg")
  };
}

// src/country-select.tsx
var React50 = __toESM(require("react"), 1);
var PopoverPrimitive5 = __toESM(require("@radix-ui/react-popover"), 1);
var import_lucide_react41 = require("lucide-react");
var import_jsx_runtime75 = require("react/jsx-runtime");
var COUNTRIES = [
  { code: "US", name: "United States", flag: "\u{1F1FA}\u{1F1F8}", dialCode: "+1" },
  { code: "GB", name: "United Kingdom", flag: "\u{1F1EC}\u{1F1E7}", dialCode: "+44" },
  { code: "IN", name: "India", flag: "\u{1F1EE}\u{1F1F3}", dialCode: "+91" },
  { code: "AU", name: "Australia", flag: "\u{1F1E6}\u{1F1FA}", dialCode: "+61" },
  { code: "CA", name: "Canada", flag: "\u{1F1E8}\u{1F1E6}", dialCode: "+1" },
  { code: "DE", name: "Germany", flag: "\u{1F1E9}\u{1F1EA}", dialCode: "+49" },
  { code: "FR", name: "France", flag: "\u{1F1EB}\u{1F1F7}", dialCode: "+33" },
  { code: "JP", name: "Japan", flag: "\u{1F1EF}\u{1F1F5}", dialCode: "+81" },
  { code: "SG", name: "Singapore", flag: "\u{1F1F8}\u{1F1EC}", dialCode: "+65" },
  { code: "AE", name: "United Arab Emirates", flag: "\u{1F1E6}\u{1F1EA}", dialCode: "+971" },
  { code: "CN", name: "China", flag: "\u{1F1E8}\u{1F1F3}", dialCode: "+86" },
  { code: "BR", name: "Brazil", flag: "\u{1F1E7}\u{1F1F7}", dialCode: "+55" },
  { code: "MX", name: "Mexico", flag: "\u{1F1F2}\u{1F1FD}", dialCode: "+52" },
  { code: "KR", name: "South Korea", flag: "\u{1F1F0}\u{1F1F7}", dialCode: "+82" },
  { code: "IT", name: "Italy", flag: "\u{1F1EE}\u{1F1F9}", dialCode: "+39" },
  { code: "ES", name: "Spain", flag: "\u{1F1EA}\u{1F1F8}", dialCode: "+34" },
  { code: "NL", name: "Netherlands", flag: "\u{1F1F3}\u{1F1F1}", dialCode: "+31" },
  { code: "SE", name: "Sweden", flag: "\u{1F1F8}\u{1F1EA}", dialCode: "+46" },
  { code: "NO", name: "Norway", flag: "\u{1F1F3}\u{1F1F4}", dialCode: "+47" },
  { code: "DK", name: "Denmark", flag: "\u{1F1E9}\u{1F1F0}", dialCode: "+45" },
  { code: "FI", name: "Finland", flag: "\u{1F1EB}\u{1F1EE}", dialCode: "+358" },
  { code: "CH", name: "Switzerland", flag: "\u{1F1E8}\u{1F1ED}", dialCode: "+41" },
  { code: "NZ", name: "New Zealand", flag: "\u{1F1F3}\u{1F1FF}", dialCode: "+64" },
  { code: "ZA", name: "South Africa", flag: "\u{1F1FF}\u{1F1E6}", dialCode: "+27" },
  { code: "NG", name: "Nigeria", flag: "\u{1F1F3}\u{1F1EC}", dialCode: "+234" },
  { code: "EG", name: "Egypt", flag: "\u{1F1EA}\u{1F1EC}", dialCode: "+20" },
  { code: "PK", name: "Pakistan", flag: "\u{1F1F5}\u{1F1F0}", dialCode: "+92" },
  { code: "BD", name: "Bangladesh", flag: "\u{1F1E7}\u{1F1E9}", dialCode: "+880" },
  { code: "ID", name: "Indonesia", flag: "\u{1F1EE}\u{1F1E9}", dialCode: "+62" },
  { code: "TH", name: "Thailand", flag: "\u{1F1F9}\u{1F1ED}", dialCode: "+66" }
];
var CountrySelect = React50.forwardRef(
  ({
    value,
    onValueChange,
    placeholder = "Select country",
    showDialCode = false,
    disabled = false,
    className
  }, ref) => {
    const [open, setOpen] = React50.useState(false);
    const [search, setSearch] = React50.useState("");
    const searchRef = React50.useRef(null);
    const selected = React50.useMemo(
      () => COUNTRIES.find((c) => c.code === value),
      [value]
    );
    const filtered = React50.useMemo(() => {
      const q = search.trim().toLowerCase();
      if (!q) return COUNTRIES;
      return COUNTRIES.filter(
        (c) => c.name.toLowerCase().includes(q) || c.code.toLowerCase().includes(q) || c.dialCode.includes(q)
      );
    }, [search]);
    React50.useEffect(() => {
      if (open) {
        const id = setTimeout(() => searchRef.current?.focus(), 0);
        return () => clearTimeout(id);
      } else {
        setSearch("");
      }
    }, [open]);
    return /* @__PURE__ */ (0, import_jsx_runtime75.jsxs)(PopoverPrimitive5.Root, { open, onOpenChange: setOpen, children: [
      /* @__PURE__ */ (0, import_jsx_runtime75.jsx)(PopoverPrimitive5.Trigger, { asChild: true, children: /* @__PURE__ */ (0, import_jsx_runtime75.jsxs)(
        "button",
        {
          ref,
          type: "button",
          disabled,
          "aria-expanded": open,
          "aria-haspopup": "listbox",
          className: cn(
            "flex h-11 min-h-11 w-full items-center justify-between gap-2.5 rounded-lg border border-border bg-card px-4 text-[15px] text-foreground",
            elevation.field,
            "transition-colors duration-pg-fast ease-pg-standard",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/35",
            "disabled:cursor-not-allowed disabled:opacity-50",
            !selected && "text-muted-foreground",
            className
          ),
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime75.jsx)("span", { className: "flex min-w-0 items-center gap-2.5", children: selected ? /* @__PURE__ */ (0, import_jsx_runtime75.jsxs)(import_jsx_runtime75.Fragment, { children: [
              /* @__PURE__ */ (0, import_jsx_runtime75.jsx)("span", { className: "text-base leading-none", "aria-hidden": "true", children: selected.flag }),
              /* @__PURE__ */ (0, import_jsx_runtime75.jsx)("span", { className: "truncate", children: selected.name }),
              showDialCode && /* @__PURE__ */ (0, import_jsx_runtime75.jsx)("span", { className: "shrink-0 text-muted-foreground", children: selected.dialCode })
            ] }) : /* @__PURE__ */ (0, import_jsx_runtime75.jsx)("span", { children: placeholder }) }),
            /* @__PURE__ */ (0, import_jsx_runtime75.jsx)(
              import_lucide_react41.ChevronDown,
              {
                className: cn(
                  "h-4 w-4 shrink-0 text-muted-foreground opacity-70 transition-transform duration-pg-fast ease-pg-standard",
                  open && "rotate-180"
                ),
                "aria-hidden": "true"
              }
            )
          ]
        }
      ) }),
      /* @__PURE__ */ (0, import_jsx_runtime75.jsx)(PopoverPrimitive5.Portal, { children: /* @__PURE__ */ (0, import_jsx_runtime75.jsx)(ScrollLockTakeover, { children: /* @__PURE__ */ (0, import_jsx_runtime75.jsxs)(
        PopoverPrimitive5.Content,
        {
          align: "start",
          sideOffset: 6,
          className: cn(
            "z-[120] w-[var(--radix-popover-trigger-width)] min-w-[260px] rounded-xl border border-border bg-popover text-popover-foreground outline-none",
            elevation.popover,
            "data-[state=open]:opacity-100 data-[state=closed]:opacity-0 transition-opacity duration-150"
          ),
          onOpenAutoFocus: (e) => e.preventDefault(),
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime75.jsxs)("div", { className: "flex items-center gap-2 border-b border-border px-3 py-2.5", children: [
              /* @__PURE__ */ (0, import_jsx_runtime75.jsx)(import_lucide_react41.Search, { className: "h-4 w-4 shrink-0 text-muted-foreground", "aria-hidden": "true" }),
              /* @__PURE__ */ (0, import_jsx_runtime75.jsx)(
                "input",
                {
                  ref: searchRef,
                  type: "text",
                  value: search,
                  onChange: (e) => setSearch(e.target.value),
                  placeholder: "Search countries\u2026",
                  className: cn(
                    "flex-1 bg-transparent text-[14px] text-foreground placeholder:text-muted-foreground",
                    "focus-visible:outline-none"
                  ),
                  "aria-label": "Search countries"
                }
              ),
              search && /* @__PURE__ */ (0, import_jsx_runtime75.jsx)(
                "button",
                {
                  type: "button",
                  onClick: () => setSearch(""),
                  className: "shrink-0 text-muted-foreground hover:text-foreground transition-colors duration-pg-fast ease-pg-standard",
                  "aria-label": "Clear search",
                  children: /* @__PURE__ */ (0, import_jsx_runtime75.jsx)("svg", { width: "14", height: "14", viewBox: "0 0 14 14", fill: "none", "aria-hidden": "true", children: /* @__PURE__ */ (0, import_jsx_runtime75.jsx)("path", { d: "M10.5 3.5L3.5 10.5M3.5 3.5L10.5 10.5", stroke: "currentColor", strokeWidth: "1.5", strokeLinecap: "round" }) })
                }
              )
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime75.jsx)(
              "div",
              {
                role: "listbox",
                "aria-label": "Countries",
                className: "max-h-64 overflow-y-auto p-1",
                children: filtered.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime75.jsx)("div", { className: "py-6 text-center text-sm text-muted-foreground", children: "No countries found" }) : filtered.map((country) => {
                  const isSelected = country.code === value;
                  return /* @__PURE__ */ (0, import_jsx_runtime75.jsxs)(
                    "button",
                    {
                      role: "option",
                      "aria-selected": isSelected,
                      type: "button",
                      onClick: () => {
                        onValueChange?.(country.code);
                        setOpen(false);
                      },
                      className: cn(
                        "flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm",
                        "transition-colors duration-pg-fast ease-pg-standard",
                        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/35",
                        "hover:bg-muted",
                        isSelected && "bg-muted/60"
                      ),
                      children: [
                        /* @__PURE__ */ (0, import_jsx_runtime75.jsx)("span", { className: "text-base leading-none", "aria-hidden": "true", children: country.flag }),
                        /* @__PURE__ */ (0, import_jsx_runtime75.jsx)("span", { className: "flex-1 truncate text-foreground", children: country.name }),
                        /* @__PURE__ */ (0, import_jsx_runtime75.jsx)("span", { className: "shrink-0 text-xs text-muted-foreground", children: country.dialCode }),
                        isSelected && /* @__PURE__ */ (0, import_jsx_runtime75.jsx)(
                          import_lucide_react41.Check,
                          {
                            className: "h-3.5 w-3.5 shrink-0 text-primary",
                            "aria-hidden": "true"
                          }
                        )
                      ]
                    },
                    country.code
                  );
                })
              }
            )
          ]
        }
      ) }) })
    ] });
  }
);
CountrySelect.displayName = "CountrySelect";

// src/icon-button.tsx
var import_lucide_react42 = require("lucide-react");
var import_react19 = require("react");
var import_jsx_runtime76 = require("react/jsx-runtime");
var variantClasses4 = {
  primary: `bg-primary text-primary-foreground border border-primary ${elevation.control} hover:bg-[var(--primary-hover)]`,
  secondary: `bg-muted text-foreground border border-border ${elevation.control} hover:bg-muted/85 dark:bg-muted/35 dark:text-foreground dark:border-border dark:hover:bg-muted/55`,
  ghost: "bg-transparent text-foreground border border-transparent hover:bg-muted focus-visible:bg-muted/80 active:bg-muted/90",
  outline: `bg-card text-foreground border border-border ${elevation.control} hover:bg-muted`,
  danger: `bg-red-600 text-white border border-red-600 ${elevation.control} hover:bg-red-700`
};
var sizeClasses5 = {
  xs: "size-7 min-w-7",
  sm: "size-8 min-w-8",
  md: "size-9 min-w-9",
  lg: "size-10 min-w-10",
  xl: "size-11 min-w-11"
};
var iconSizeClasses = {
  xs: "size-3.5",
  sm: "size-3.5",
  md: "size-4",
  lg: "size-[1.125rem]",
  xl: "size-5"
};
var roundedClasses = {
  sm: "rounded-md",
  md: "rounded-lg",
  lg: "rounded-xl",
  full: "rounded-full"
};
var IconButton = (0, import_react19.forwardRef)(
  ({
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
  }, ref) => {
    const button = /* @__PURE__ */ (0, import_jsx_runtime76.jsx)(
      "button",
      {
        ref,
        "aria-label": ariaLabel,
        disabled: disabled || isLoading,
        className: cn(
          "inline-flex shrink-0 items-center justify-center font-medium",
          "transition-colors duration-pg-fast ease-pg-standard",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/35",
          "disabled:cursor-not-allowed disabled:opacity-50",
          variantClasses4[variant],
          sizeClasses5[size],
          roundedClasses[rounded],
          className
        ),
        ...props,
        children: isLoading ? /* @__PURE__ */ (0, import_jsx_runtime76.jsx)(import_lucide_react42.Loader2, { className: cn("animate-spin", iconSizeClasses[size]) }) : children
      }
    );
    const label = tooltip ?? ariaLabel;
    const skipUnlessFocusVisible = (event) => {
      if (!isFocusVisible(event.currentTarget)) event.preventDefault();
    };
    if (label === false || label === "" || label == null) return button;
    return /* @__PURE__ */ (0, import_jsx_runtime76.jsx)(TooltipProvider, { delayDuration: 200, children: /* @__PURE__ */ (0, import_jsx_runtime76.jsxs)(Tooltip, { children: [
      /* @__PURE__ */ (0, import_jsx_runtime76.jsx)(TooltipTrigger, { asChild: true, onFocus: skipUnlessFocusVisible, children: button }),
      /* @__PURE__ */ (0, import_jsx_runtime76.jsx)(TooltipContent, { children: label })
    ] }) });
  }
);
IconButton.displayName = "IconButton";
function isFocusVisible(element) {
  try {
    return element.matches(":focus-visible");
  } catch {
    return true;
  }
}

// src/time-picker.tsx
var React51 = __toESM(require("react"), 1);
var import_react_dom2 = require("react-dom");
var import_react_remove_scroll3 = require("react-remove-scroll");
var import_lucide_react43 = require("lucide-react");
var import_jsx_runtime77 = require("react/jsx-runtime");
function pad2(n) {
  return String(n).padStart(2, "0");
}
function parseHHMM(v) {
  if (!v) return null;
  const parts = v.split(":");
  if (parts.length < 2) return null;
  const h = Number(parts[0]);
  const m = Number(parts[1]);
  if (isNaN(h) || isNaN(m)) return null;
  return { h, m };
}
function toHHMM(h, m) {
  return `${pad2(h)}:${pad2(m)}`;
}
function displayTime2(value, use24Hour) {
  const p = parseHHMM(value);
  if (!p) return "";
  if (use24Hour) return `${pad2(p.h)}:${pad2(p.m)}`;
  const period = p.h < 12 ? "AM" : "PM";
  const displayH = p.h % 12 === 0 ? 12 : p.h % 12;
  return `${pad2(displayH)}:${pad2(p.m)} ${period}`;
}
var ITEM_H = 36;
var VISIBLE = 5;
var PAD = 2;
function ScrollColumn({
  items,
  selected,
  onSelect,
  renderItem,
  getKey
}) {
  const containerRef = React51.useRef(null);
  const debounceRef = React51.useRef(null);
  const programmaticRef = React51.useRef(false);
  const selectedIndex = items.findIndex((item) => getKey(item) === getKey(selected));
  const scrollToIndex = React51.useCallback(
    (index, behavior = "smooth") => {
      const el = containerRef.current;
      if (!el) return;
      programmaticRef.current = true;
      el.scrollTo({ top: index * ITEM_H, behavior });
      if (behavior === "smooth") {
        setTimeout(() => {
          programmaticRef.current = false;
        }, 350);
      } else {
        programmaticRef.current = false;
      }
    },
    []
  );
  React51.useEffect(() => {
    if (selectedIndex >= 0) scrollToIndex(selectedIndex, "instant");
  }, []);
  React51.useEffect(() => {
    if (selectedIndex >= 0) scrollToIndex(selectedIndex, "smooth");
  }, [selectedIndex]);
  function handleScroll() {
    if (programmaticRef.current) return;
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      const el = containerRef.current;
      if (!el) return;
      const index = Math.round(el.scrollTop / ITEM_H);
      const clamped = Math.max(0, Math.min(index, items.length - 1));
      onSelect(items[clamped]);
      scrollToIndex(clamped, "smooth");
    }, 80);
  }
  return /* @__PURE__ */ (0, import_jsx_runtime77.jsxs)("div", { className: "relative flex flex-col items-center", style: { width: 64 }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime77.jsx)(
      "div",
      {
        className: "pointer-events-none absolute left-0 right-0 rounded-lg bg-primary/10",
        style: {
          top: PAD * ITEM_H,
          height: ITEM_H,
          zIndex: 1
        }
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime77.jsxs)(
      "div",
      {
        ref: containerRef,
        onScroll: handleScroll,
        className: "relative z-10 overflow-y-scroll",
        style: {
          height: VISIBLE * ITEM_H,
          scrollSnapType: "y mandatory",
          scrollbarWidth: "none",
          msOverflowStyle: "none"
        },
        children: [
          Array.from({ length: PAD }).map((_, i) => /* @__PURE__ */ (0, import_jsx_runtime77.jsx)("div", { style: { height: ITEM_H } }, `pad-top-${i}`)),
          items.map((item) => {
            const isSelected = getKey(item) === getKey(selected);
            return /* @__PURE__ */ (0, import_jsx_runtime77.jsx)(
              "div",
              {
                onClick: () => {
                  onSelect(item);
                  scrollToIndex(items.findIndex((it) => getKey(it) === getKey(item)), "smooth");
                },
                className: cn(
                  "flex cursor-pointer items-center justify-center text-[14px] font-medium transition-colors duration-150 select-none",
                  isSelected ? "text-primary font-semibold" : "text-muted-foreground hover:text-foreground"
                ),
                style: {
                  height: ITEM_H,
                  scrollSnapAlign: "start"
                },
                children: renderItem(item)
              },
              getKey(item)
            );
          }),
          Array.from({ length: PAD }).map((_, i) => /* @__PURE__ */ (0, import_jsx_runtime77.jsx)("div", { style: { height: ITEM_H } }, `pad-bot-${i}`))
        ]
      }
    )
  ] });
}
var PANEL_W = 224;
var PANEL_H = 220;
var TimePicker = React51.forwardRef(
  ({
    value,
    onValueChange,
    use24Hour = false,
    placeholder = "Select time",
    label,
    disabled = false,
    className
  }, ref) => {
    const parsed = parseHHMM(value);
    const [hour, setHour] = React51.useState(() => {
      if (!parsed) return use24Hour ? 0 : 12;
      if (use24Hour) return parsed.h;
      return parsed.h % 12 === 0 ? 12 : parsed.h % 12;
    });
    const [minute, setMinute] = React51.useState(() => parsed?.m ?? 0);
    const [period, setPeriod] = React51.useState(() => {
      if (!parsed) return "AM";
      return parsed.h < 12 ? "AM" : "PM";
    });
    React51.useEffect(() => {
      const p = parseHHMM(value);
      if (p) {
        setMinute(p.m);
        if (use24Hour) {
          setHour(p.h);
        } else {
          setHour(p.h % 12 === 0 ? 12 : p.h % 12);
          setPeriod(p.h < 12 ? "AM" : "PM");
        }
      }
    }, [value]);
    const [open, setOpen] = React51.useState(false);
    const [panelPos, setPanelPos] = React51.useState({ top: 0, left: 0 });
    const [mounted, setMounted] = React51.useState(false);
    const triggerRef = React51.useRef(null);
    const panelRef = React51.useRef(null);
    React51.useEffect(() => {
      setMounted(true);
    }, []);
    function openPanel() {
      if (disabled) return;
      const el = triggerRef.current;
      if (!el) return;
      el.scrollIntoView({ block: "nearest", behavior: "auto" });
      requestAnimationFrame(() => {
        if (!triggerRef.current) return;
        const rect = triggerRef.current.getBoundingClientRect();
        const vw = window.innerWidth;
        const vh = window.innerHeight;
        let left = rect.left;
        if (left + PANEL_W > vw - 8) left = vw - PANEL_W - 8;
        let top = rect.bottom + 6;
        if (top + PANEL_H > vh - 8) top = rect.top - PANEL_H - 6;
        setPanelPos({ top, left });
        setOpen(true);
      });
    }
    React51.useEffect(() => {
      if (!open) return;
      function handler(e) {
        const inTrigger = triggerRef.current?.contains(e.target);
        const inPanel = panelRef.current?.contains(e.target);
        if (!inTrigger && !inPanel) setOpen(false);
      }
      document.addEventListener("mousedown", handler);
      return () => document.removeEventListener("mousedown", handler);
    }, [open]);
    function emitChange(h, m, p) {
      let h24 = h;
      if (!use24Hour) {
        if (p === "AM") h24 = h === 12 ? 0 : h;
        else h24 = h === 12 ? 12 : h + 12;
      }
      onValueChange(toHHMM(h24, m));
    }
    function handleHourChange(h) {
      setHour(h);
      emitChange(h, minute, period);
    }
    function handleMinuteChange(m) {
      setMinute(m);
      emitChange(hour, m, period);
    }
    function handlePeriodChange(p) {
      setPeriod(p);
      emitChange(hour, minute, p);
    }
    const hours = use24Hour ? Array.from({ length: 24 }, (_, i) => i) : Array.from({ length: 12 }, (_, i) => i + 1);
    const minutes = Array.from({ length: 60 }, (_, i) => i);
    function handleClear(e) {
      e.stopPropagation();
      onValueChange("");
    }
    const panel = open ? /* @__PURE__ */ (0, import_jsx_runtime77.jsx)(import_react_remove_scroll3.RemoveScroll, { allowPinchZoom: true, children: /* @__PURE__ */ (0, import_jsx_runtime77.jsxs)(
      "div",
      {
        ref: panelRef,
        className: cn(
          "isolate rounded-xl border border-border bg-popover text-popover-foreground",
          elevation.popover,
          "flex flex-col gap-0"
        ),
        style: {
          position: "fixed",
          top: panelPos.top,
          left: panelPos.left,
          width: PANEL_W,
          zIndex: 2e4,
          // See DatePicker: a modal Radix Dialog puts `pointer-events: none`
          // on <body>, which this portaled panel would otherwise inherit —
          // the columns rendered but no row could be clicked.
          pointerEvents: "auto"
        },
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime77.jsxs)("div", { className: "flex items-center gap-1.5 border-b border-border px-4 py-2.5", children: [
            /* @__PURE__ */ (0, import_jsx_runtime77.jsx)(import_lucide_react43.Clock, { className: "size-3.5 text-muted-foreground" }),
            /* @__PURE__ */ (0, import_jsx_runtime77.jsx)("span", { className: "text-[13px] font-medium text-muted-foreground", children: value ? displayTime2(value, use24Hour) : "\u2014" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime77.jsxs)(
            "div",
            {
              className: "flex items-center justify-around px-2 pt-2 pb-0.5",
              style: { paddingLeft: 8, paddingRight: use24Hour ? 8 : 8 },
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime77.jsx)("span", { className: "w-16 text-center text-[11px] font-semibold uppercase tracking-wider text-muted-foreground/70", children: "Hr" }),
                /* @__PURE__ */ (0, import_jsx_runtime77.jsx)("span", { className: "w-16 text-center text-[11px] font-semibold uppercase tracking-wider text-muted-foreground/70", children: "Min" }),
                !use24Hour && /* @__PURE__ */ (0, import_jsx_runtime77.jsx)("span", { className: "w-16 text-center text-[11px] font-semibold uppercase tracking-wider text-muted-foreground/70", children: "AM/PM" })
              ]
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime77.jsxs)("div", { className: "flex items-center justify-around px-2 pb-3", children: [
            /* @__PURE__ */ (0, import_jsx_runtime77.jsx)(
              ScrollColumn,
              {
                items: hours,
                selected: hour,
                onSelect: handleHourChange,
                renderItem: (h) => pad2(h),
                getKey: (h) => h
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime77.jsx)("div", { className: "text-[18px] font-light text-muted-foreground/50 pb-0.5", children: ":" }),
            /* @__PURE__ */ (0, import_jsx_runtime77.jsx)(
              ScrollColumn,
              {
                items: minutes,
                selected: minute,
                onSelect: handleMinuteChange,
                renderItem: (m) => pad2(m),
                getKey: (m) => m
              }
            ),
            !use24Hour && /* @__PURE__ */ (0, import_jsx_runtime77.jsxs)(import_jsx_runtime77.Fragment, { children: [
              /* @__PURE__ */ (0, import_jsx_runtime77.jsx)("div", { className: "w-px self-stretch bg-border mx-1" }),
              /* @__PURE__ */ (0, import_jsx_runtime77.jsx)(
                ScrollColumn,
                {
                  items: ["AM", "PM"],
                  selected: period,
                  onSelect: handlePeriodChange,
                  renderItem: (p) => p,
                  getKey: (p) => p
                }
              )
            ] })
          ] })
        ]
      }
    ) }) : null;
    function mergeRef(el) {
      triggerRef.current = el;
      if (typeof ref === "function") ref(el);
      else if (ref) ref.current = el;
    }
    return /* @__PURE__ */ (0, import_jsx_runtime77.jsxs)("div", { className: cn("relative", className), children: [
      label && /* @__PURE__ */ (0, import_jsx_runtime77.jsx)("p", { className: "mb-1.5 text-sm font-medium text-foreground", children: label }),
      /* @__PURE__ */ (0, import_jsx_runtime77.jsxs)(
        "button",
        {
          ref: mergeRef,
          type: "button",
          disabled,
          onClick: () => open ? setOpen(false) : openPanel(),
          className: cn(
            "flex h-11 min-h-11 w-full items-center gap-3 rounded-lg border border-border bg-card px-4 text-left text-[15px]",
            elevation.field,
            "transition-colors duration-150",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/35",
            open && "border-ring ring-2 ring-ring/35",
            !open && !disabled && "hover:border-muted-foreground/45",
            disabled && "cursor-not-allowed opacity-50"
          ),
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime77.jsx)(import_lucide_react43.Clock, { className: "size-[1.0625rem] shrink-0 text-muted-foreground" }),
            /* @__PURE__ */ (0, import_jsx_runtime77.jsx)(
              "span",
              {
                className: cn(
                  "flex-1 truncate",
                  value ? "text-foreground" : "text-muted-foreground"
                ),
                children: value ? displayTime2(value, use24Hour) : placeholder
              }
            ),
            value && !disabled ? /* @__PURE__ */ (0, import_jsx_runtime77.jsx)(
              import_lucide_react43.X,
              {
                className: "size-3.5 shrink-0 text-muted-foreground hover:text-foreground transition-colors duration-150",
                onClick: handleClear
              }
            ) : /* @__PURE__ */ (0, import_jsx_runtime77.jsx)(
              import_lucide_react43.ChevronDown,
              {
                className: cn(
                  "size-[1.0625rem] shrink-0 text-muted-foreground transition-transform duration-150",
                  open && "rotate-180"
                )
              }
            )
          ]
        }
      ),
      mounted && panel && (0, import_react_dom2.createPortal)(/* @__PURE__ */ (0, import_jsx_runtime77.jsx)(ScrollLockTakeover, { children: panel }), document.body)
    ] });
  }
);
TimePicker.displayName = "TimePicker";

// src/heading.tsx
var React52 = __toESM(require("react"), 1);
var import_jsx_runtime78 = require("react/jsx-runtime");
var headingSizeClasses = {
  xs: "text-sm font-semibold",
  sm: "text-base font-semibold",
  md: "text-lg font-semibold",
  lg: "text-xl font-semibold",
  xl: "text-2xl font-semibold",
  "2xl": "text-3xl font-semibold tracking-tight",
  "3xl": "text-4xl font-semibold tracking-tight"
};
var headingColorClasses = {
  default: "text-foreground",
  subtle: "text-muted-foreground",
  primary: "text-primary"
};
var defaultSizeForLevel = {
  1: "2xl",
  2: "md",
  3: "md",
  4: "sm",
  5: "xs",
  6: "xs"
};
var Heading = React52.forwardRef(
  ({
    level = 2,
    as,
    size,
    color = "default",
    className,
    children,
    ...props
  }, ref) => {
    const Tag2 = as ?? `h${level}`;
    const resolvedSize = size ?? defaultSizeForLevel[level] ?? "md";
    return /* @__PURE__ */ (0, import_jsx_runtime78.jsx)(
      Tag2,
      {
        ref,
        className: cn(
          headingSizeClasses[resolvedSize],
          headingColorClasses[color],
          className
        ),
        ...props,
        children
      }
    );
  }
);
Heading.displayName = "Heading";
var textSizeClasses = {
  xs: "text-xs",
  sm: "text-sm",
  md: "text-base",
  lg: "text-lg"
};
var textWeightClasses = {
  normal: "font-normal",
  medium: "font-medium",
  semibold: "font-semibold"
};
var textColorClasses = {
  default: "text-foreground",
  subtle: "text-muted-foreground",
  primary: "text-primary",
  disabled: "text-muted-foreground opacity-50"
};
var Text = React52.forwardRef(
  ({
    as: Tag2 = "p",
    size = "sm",
    weight = "normal",
    color = "default",
    truncate = false,
    className,
    children,
    ...props
  }, ref) => {
    return /* @__PURE__ */ (0, import_jsx_runtime78.jsx)(
      Tag2,
      {
        ref,
        className: cn(
          textSizeClasses[size],
          textWeightClasses[weight],
          textColorClasses[color],
          truncate && "truncate",
          className
        ),
        ...props,
        children
      }
    );
  }
);
Text.displayName = "Text";
var metricSizeClasses = {
  sm: "text-xl",
  md: "text-2xl",
  lg: "text-3xl",
  xl: "text-4xl"
};
var metricTrendClasses = {
  up: "text-green-600",
  down: "text-red-600",
  neutral: "text-foreground"
};
var MetricText = React52.forwardRef(
  ({
    size = "md",
    trend = "neutral",
    prefix,
    suffix,
    className,
    children,
    ...props
  }, ref) => {
    return /* @__PURE__ */ (0, import_jsx_runtime78.jsxs)(
      "span",
      {
        ref,
        className: cn(
          "font-semibold tabular-nums tracking-tight",
          metricSizeClasses[size],
          metricTrendClasses[trend],
          className
        ),
        ...props,
        children: [
          prefix != null && /* @__PURE__ */ (0, import_jsx_runtime78.jsx)("span", { className: "mr-0.5 text-[0.75em] font-medium opacity-70", children: prefix }),
          children,
          suffix != null && /* @__PURE__ */ (0, import_jsx_runtime78.jsx)("span", { className: "ml-0.5 text-[0.75em] font-medium opacity-70", children: suffix })
        ]
      }
    );
  }
);
MetricText.displayName = "MetricText";

// src/progress-indicator.tsx
var React53 = __toESM(require("react"), 1);
var import_jsx_runtime79 = require("react/jsx-runtime");
var dotSizeMap = {
  sm: {
    base: "h-1.5 w-1.5",
    active: "h-1.5 w-4"
  },
  md: {
    base: "h-2 w-2",
    active: "h-2 w-6"
  },
  lg: {
    base: "h-2.5 w-2.5",
    active: "h-2.5 w-8"
  }
};
var ProgressIndicator = React53.forwardRef(
  ({ className, selectedIndex, values, size = "md", onChange, ...props }, ref) => {
    const containerRef = React53.useRef(null);
    const handleKeyDown = React53.useCallback(
      (e) => {
        if (!onChange) return;
        if (e.key === "ArrowRight") {
          e.preventDefault();
          const next = Math.min(selectedIndex + 1, values.length - 1);
          if (next !== selectedIndex) onChange(next);
        } else if (e.key === "ArrowLeft") {
          e.preventDefault();
          const prev = Math.max(selectedIndex - 1, 0);
          if (prev !== selectedIndex) onChange(prev);
        }
      },
      [onChange, selectedIndex, values.length]
    );
    const sizes3 = dotSizeMap[size];
    return /* @__PURE__ */ (0, import_jsx_runtime79.jsx)(
      "div",
      {
        ref,
        role: "tablist",
        "aria-label": props["aria-label"] ?? "Step indicator",
        tabIndex: 0,
        onKeyDown: handleKeyDown,
        className: cn("flex items-center gap-1.5 outline-none focus-visible:outline-none", className),
        ...props,
        children: values.map((label, index) => {
          const isActive = index === selectedIndex;
          return /* @__PURE__ */ (0, import_jsx_runtime79.jsx)(
            "button",
            {
              type: "button",
              role: "tab",
              "aria-label": label,
              "aria-current": isActive ? "step" : void 0,
              "aria-selected": isActive,
              tabIndex: -1,
              onClick: () => onChange?.(index),
              className: cn(
                "rounded-full transition-all duration-pg-normal ease-pg-standard",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/35",
                "disabled:cursor-not-allowed disabled:opacity-50",
                isActive ? cn("bg-primary", sizes3.active) : cn(
                  "bg-muted-foreground/30 hover:bg-muted-foreground/50",
                  sizes3.base
                )
              )
            },
            index
          );
        })
      }
    );
  }
);
ProgressIndicator.displayName = "ProgressIndicator";

// src/visually-hidden.tsx
var React54 = __toESM(require("react"), 1);
var import_jsx_runtime80 = require("react/jsx-runtime");
var VisuallyHidden = React54.forwardRef(
  ({ as: Component = "span", focusable = false, className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime80.jsx)(
    Component,
    {
      ref,
      className: cn(
        focusable ? "sr-only focus:not-sr-only focus:absolute focus:z-50 focus:px-4 focus:py-2 focus:bg-card focus:text-foreground focus:rounded-md focus:shadow-lg focus:ring-2 focus:ring-ring" : "sr-only",
        className
      ),
      ...props
    }
  )
);
VisuallyHidden.displayName = "VisuallyHidden";

// src/filter-chips.tsx
var import_react20 = require("react");
var import_lucide_react44 = require("lucide-react");

// src/format-datetime.ts
var MONTHS_SHORT = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec"
];
var DAYS_SHORT = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
var EMPTY_DATE = "\u2014";
function parseApiDate(value) {
  if (value === null || value === void 0 || value === "") return null;
  if (value instanceof Date) return Number.isNaN(value.getTime()) ? null : value;
  if (typeof value === "number") {
    const fromMillis = new Date(value);
    return Number.isNaN(fromMillis.getTime()) ? null : fromMillis;
  }
  const raw = value.trim();
  const slashed = raw.match(
    /^(\d{2})\/(\d{2})\/(\d{4})(?:[ T](\d{2}):(\d{2})(?::(\d{2}))?)?$/
  );
  if (slashed) {
    const [, dd, mm, yyyy, hh = "0", min = "0", ss = "0"] = slashed;
    const parsed2 = new Date(
      Number(yyyy),
      Number(mm) - 1,
      Number(dd),
      Number(hh),
      Number(min),
      Number(ss)
    );
    return Number.isNaN(parsed2.getTime()) ? null : parsed2;
  }
  if (/^\d+$/.test(raw)) {
    const parsed2 = new Date(Number(raw));
    return Number.isNaN(parsed2.getTime()) ? null : parsed2;
  }
  const parsed = new Date(raw);
  return Number.isNaN(parsed.getTime()) ? null : parsed;
}
function formatTime(date) {
  const hours24 = date.getHours();
  const hours12 = hours24 % 12 || 12;
  const meridiem = hours24 >= 12 ? "PM" : "AM";
  return `${String(hours12).padStart(2, "0")}:${String(date.getMinutes()).padStart(2, "0")} ${meridiem}`;
}
function formatDateOnly(date) {
  const yy = String(date.getFullYear() % 100).padStart(2, "0");
  return `${date.getDate()} ${MONTHS_SHORT[date.getMonth()]} '${yy}`;
}
function formatDateTime(date) {
  return `${formatDateOnly(date)}, ${formatTime(date)}`;
}
function formatTimestamp(value, fallback = EMPTY_DATE) {
  const date = parseApiDate(value);
  return date ? formatDateTime(date) : fallback;
}
function formatDateStamp(value, fallback = EMPTY_DATE) {
  const date = parseApiDate(value);
  return date ? formatDateOnly(date) : fallback;
}
function formatTimeStamp(value, fallback = EMPTY_DATE) {
  const date = parseApiDate(value);
  return date ? formatTime(date) : fallback;
}
function formatWeekdayDate(value, fallback = EMPTY_DATE) {
  const date = parseApiDate(value);
  if (!date) return fallback;
  return `${DAYS_SHORT[date.getDay()]}, ${date.getDate()} ${MONTHS_SHORT[date.getMonth()]}`;
}
function formatMonthLabel(monthKey2) {
  const [year, month] = monthKey2.split("-");
  const name = MONTHS_SHORT[Number(month) - 1];
  if (!year || !name) return monthKey2;
  return `${name} ${year}`;
}

// src/filter-chips.tsx
var import_jsx_runtime81 = require("react/jsx-runtime");
var POPOVER_FIT = "flex max-h-[var(--radix-popover-content-available-height)] flex-col overflow-hidden";
var FILTER_SCROLL_AREA = "min-h-0 flex-1 overflow-y-auto";
var FilterChipGroupContext = (0, import_react20.createContext)(null);
function FilterChipGroup({
  children,
  className
}) {
  const [openKey, setOpenKey] = (0, import_react20.useState)(null);
  const openKeyRef = (0, import_react20.useRef)(null);
  const frameRef = (0, import_react20.useRef)(null);
  const handoffFromRef = (0, import_react20.useRef)(null);
  const apply = (0, import_react20.useCallback)((next) => {
    openKeyRef.current = next;
    setOpenKey(next);
  }, []);
  const setOpen = (0, import_react20.useCallback)(
    (key, open) => {
      if (frameRef.current !== null) {
        cancelAnimationFrame(frameRef.current);
        frameRef.current = null;
      }
      if (!open) {
        if (openKeyRef.current === key) apply(null);
        return;
      }
      if (openKeyRef.current !== null && openKeyRef.current !== key) {
        handoffFromRef.current = openKeyRef.current;
        apply(null);
        frameRef.current = requestAnimationFrame(() => {
          frameRef.current = null;
          apply(key);
        });
        return;
      }
      apply(key);
    },
    [apply]
  );
  (0, import_react20.useEffect)(
    () => () => {
      if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
    },
    []
  );
  const consumeHandoff = (0, import_react20.useCallback)((key) => {
    if (handoffFromRef.current !== key) return false;
    handoffFromRef.current = null;
    return true;
  }, []);
  const value = (0, import_react20.useMemo)(
    () => ({ openKey, setOpen, consumeHandoff }),
    [openKey, setOpen, consumeHandoff]
  );
  return /* @__PURE__ */ (0, import_jsx_runtime81.jsx)(FilterChipGroupContext.Provider, { value, children: /* @__PURE__ */ (0, import_jsx_runtime81.jsx)("div", { className: cn("flex flex-wrap items-center gap-2", className), children }) });
}
function useFilterChipState(key, controlled) {
  const group = (0, import_react20.useContext)(FilterChipGroupContext);
  const [localOpen, setLocalOpen] = (0, import_react20.useState)(false);
  const isControlled = controlled?.open !== void 0;
  const onOpenChange = (0, import_react20.useCallback)(
    (next) => {
      controlled?.onOpenChange?.(next);
      if (isControlled) return;
      if (group) group.setOpen(key, next);
      else setLocalOpen(next);
    },
    [controlled, isControlled, group, key]
  );
  const open = isControlled ? controlled.open : group ? group.openKey === key : localOpen;
  const onCloseAutoFocus = (0, import_react20.useCallback)(
    (event) => {
      if (group?.consumeHandoff(key)) {
        event.preventDefault();
      }
    },
    [group, key]
  );
  return { open, onOpenChange, onCloseAutoFocus };
}
function FilterChipShell({
  active,
  children,
  className
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime81.jsx)(
    "div",
    {
      className: cn(
        "inline-flex h-auto shrink-0 items-center rounded-full border border-dashed border-border bg-card",
        elevation.field,
        active && "border-solid border-primary bg-primary/10 ring-1 ring-primary/30",
        className
      ),
      children
    }
  );
}
function FilterChipClearButton({
  label,
  onClick
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime81.jsx)(
    Button,
    {
      type: "button",
      variant: "ghost",
      size: "sm",
      "aria-label": `Clear ${label} filter`,
      onClick,
      className: "h-auto min-h-0 shrink-0 rounded-full border border-transparent px-2 py-1 text-primary/70 hover:text-primary",
      children: /* @__PURE__ */ (0, import_jsx_runtime81.jsx)(import_lucide_react44.X, { className: "h-3 w-3" })
    }
  );
}
var FilterChipLabelTrigger = (0, import_react20.forwardRef)(({ label, active, count, className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime81.jsx)(
  Button,
  {
    ref,
    type: "button",
    variant: "ghost",
    size: "sm",
    leftIcon: !active ? /* @__PURE__ */ (0, import_jsx_runtime81.jsx)("span", { className: "flex h-3.5 w-3.5 items-center justify-center", children: /* @__PURE__ */ (0, import_jsx_runtime81.jsx)(import_lucide_react44.Plus, { className: "h-3 w-3" }) }) : void 0,
    rightIcon: active ? /* @__PURE__ */ (0, import_jsx_runtime81.jsx)("span", { className: "flex h-3.5 items-center justify-center", children: count != null && count > 0 ? /* @__PURE__ */ (0, import_jsx_runtime81.jsx)("span", { className: "rounded-full bg-primary/15 px-1.5 text-[10px] font-semibold tabular-nums text-primary", children: count }) : (
      /* Drawn the way Badge draws its dot: the same size-1.5 rounded
         fill in the primary accent. A state marker, not a count. */
      /* @__PURE__ */ (0, import_jsx_runtime81.jsx)("span", { className: "size-1.5 rounded-full bg-primary", "aria-hidden": true })
    ) }) : void 0,
    className: cn(
      "h-auto min-h-0 shrink-0 rounded-full border border-transparent py-1",
      active ? "pl-1.5 pr-2.5 font-semibold text-primary hover:text-primary" : "pl-2.5 pr-2.5 text-muted-foreground hover:text-foreground",
      className
    ),
    ...props,
    children: label
  }
));
FilterChipLabelTrigger.displayName = "FilterChipLabelTrigger";
function FilterChipActions({
  onClear,
  onApply,
  clearDisabled,
  applyDisabled,
  hideClear
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime81.jsxs)(
    "div",
    {
      className: cn(
        "flex shrink-0 items-center gap-2 border-t border-border px-3 py-2",
        hideClear ? "justify-end" : "justify-between"
      ),
      children: [
        hideClear ? null : /* @__PURE__ */ (0, import_jsx_runtime81.jsx)(
          Button,
          {
            type: "button",
            variant: "ghost",
            size: "sm",
            onClick: onClear,
            disabled: clearDisabled,
            className: "text-muted-foreground hover:text-foreground",
            children: "Clear"
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime81.jsx)(
          Button,
          {
            type: "button",
            variant: "primary",
            size: "sm",
            onClick: onApply,
            disabled: applyDisabled,
            children: "Apply"
          }
        )
      ]
    }
  );
}
function FilterChip({
  chipKey,
  label,
  active,
  count,
  onClear,
  children,
  align = "start",
  contentClassName,
  open: controlledOpen,
  onOpenChange: controlledOnOpenChange,
  onOpen
}) {
  const { open, onOpenChange, onCloseAutoFocus } = useFilterChipState(chipKey, {
    open: controlledOpen,
    onOpenChange: controlledOnOpenChange
  });
  return /* @__PURE__ */ (0, import_jsx_runtime81.jsxs)(
    Popover,
    {
      open,
      onOpenChange: (next) => {
        onOpenChange(next);
        if (next) onOpen?.();
      },
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime81.jsxs)(FilterChipShell, { active, children: [
          active && onClear ? /* @__PURE__ */ (0, import_jsx_runtime81.jsx)(
            FilterChipClearButton,
            {
              label,
              onClick: () => {
                onClear();
                onOpenChange(false);
              }
            }
          ) : null,
          /* @__PURE__ */ (0, import_jsx_runtime81.jsx)(PopoverTrigger, { asChild: true, children: /* @__PURE__ */ (0, import_jsx_runtime81.jsx)(FilterChipLabelTrigger, { label, active, count }) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime81.jsx)(
          PopoverContent,
          {
            align,
            className: cn("w-auto p-0", POPOVER_FIT, contentClassName),
            onCloseAutoFocus,
            children
          }
        )
      ]
    }
  );
}
function SelectFilterChip({
  chipKey,
  label,
  options,
  selected,
  onChange,
  searchThreshold = 8,
  showCount = true,
  invert = false,
  onInvertChange,
  invertLabel = "Invert filter",
  emptyText,
  align = "start",
  open,
  onOpenChange
}) {
  const key = chipKey ?? label;
  const chip = useFilterChipState(key, { open, onOpenChange });
  const [draft, setDraft] = (0, import_react20.useState)(selected);
  const [draftInvert, setDraftInvert] = (0, import_react20.useState)(invert);
  const [query, setQuery] = (0, import_react20.useState)("");
  const supportsInvert = !!onInvertChange;
  const isActive = selected.length > 0;
  const visible = (0, import_react20.useMemo)(() => {
    const q = query.trim().toLowerCase();
    if (!q) return options;
    return options.filter(
      (o) => o.label.toLowerCase().includes(q) || o.value.toLowerCase().includes(q)
    );
  }, [options, query]);
  const toggle = (value) => setDraft(
    (prev) => prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value]
  );
  return /* @__PURE__ */ (0, import_jsx_runtime81.jsxs)(
    FilterChip,
    {
      chipKey: key,
      label: supportsInvert && invert && isActive ? `${label} (excluded)` : label,
      active: isActive,
      count: showCount ? selected.length : void 0,
      align,
      open: chip.open,
      onOpenChange: chip.onOpenChange,
      onOpen: () => {
        setDraft(selected);
        setDraftInvert(invert);
        setQuery("");
      },
      onClear: () => {
        onChange([]);
        setDraft([]);
        onInvertChange?.(false);
        setDraftInvert(false);
      },
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime81.jsx)(
          FilterChipPanel,
          {
            options: visible,
            draft,
            onToggle: toggle,
            query: options.length >= searchThreshold ? query : void 0,
            onQueryChange: setQuery,
            searchPlaceholder: `Search ${label.toLowerCase()}`,
            emptyText,
            invert: supportsInvert ? draftInvert : void 0,
            onInvertChange: setDraftInvert,
            invertLabel
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime81.jsx)(
          FilterChipActions,
          {
            onClear: () => {
              onChange([]);
              setDraft([]);
              onInvertChange?.(false);
              setDraftInvert(false);
            },
            clearDisabled: draft.length === 0 && selected.length === 0 && !draftInvert && !invert,
            onApply: () => {
              onChange(draft);
              onInvertChange?.(draftInvert);
              chip.onOpenChange(false);
            }
          }
        )
      ]
    }
  );
}
function FilterChipPanel({
  options,
  draft,
  onToggle,
  query,
  onQueryChange,
  searchPlaceholder,
  emptyText,
  invert,
  onInvertChange,
  invertLabel
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime81.jsxs)("div", { className: "flex min-h-0 w-60 flex-1 flex-col", children: [
    query !== void 0 ? /* @__PURE__ */ (0, import_jsx_runtime81.jsx)("div", { className: "shrink-0 border-b border-border p-2", children: /* @__PURE__ */ (0, import_jsx_runtime81.jsx)(
      Input,
      {
        value: query,
        onChange: (e) => onQueryChange(e.target.value),
        placeholder: searchPlaceholder,
        className: "h-8 text-[12.5px]"
      }
    ) }) : null,
    /* @__PURE__ */ (0, import_jsx_runtime81.jsx)("div", { className: cn("max-h-64 space-y-0.5 p-2", FILTER_SCROLL_AREA), children: options.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime81.jsx)("p", { className: "px-1 py-4 text-center text-[12.5px] text-muted-foreground", children: emptyText ?? "No matches" }) : options.map((option) => /* @__PURE__ */ (0, import_jsx_runtime81.jsxs)(
      "label",
      {
        className: "flex cursor-pointer items-center gap-2 rounded-md px-1 py-1 text-[12.5px] text-foreground hover:bg-muted/50",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime81.jsx)(
            Checkbox,
            {
              checked: draft.includes(option.value),
              onCheckedChange: () => onToggle(option.value)
            }
          ),
          option.icon,
          /* @__PURE__ */ (0, import_jsx_runtime81.jsx)("span", { className: "min-w-0 flex-1 truncate", children: option.label }),
          option.hint ? /* @__PURE__ */ (0, import_jsx_runtime81.jsx)("span", { className: "shrink-0 text-[11px] tabular-nums text-muted-foreground", children: option.hint }) : null
        ]
      },
      option.value
    )) }),
    invert !== void 0 ? /* @__PURE__ */ (0, import_jsx_runtime81.jsxs)("label", { className: "flex shrink-0 cursor-pointer items-center gap-2 border-t border-border px-3 py-2 text-[12.5px] text-foreground", children: [
      /* @__PURE__ */ (0, import_jsx_runtime81.jsx)(
        Checkbox,
        {
          checked: invert,
          onCheckedChange: (c) => onInvertChange(c === true)
        }
      ),
      invertLabel
    ] }) : null
  ] });
}
function SingleSelectFilterChip({
  chipKey,
  label,
  options,
  value,
  onChange,
  align = "start",
  showValueInLabel = false,
  clearable = true,
  open,
  onOpenChange
}) {
  const key = chipKey ?? label;
  const chip = useFilterChipState(key, { open, onOpenChange });
  const isActive = value !== "";
  const chosen = options.find((o) => o.value === value);
  return /* @__PURE__ */ (0, import_jsx_runtime81.jsx)(
    FilterChip,
    {
      chipKey: key,
      label: showValueInLabel && chosen ? `${label}: ${chosen.label}` : label,
      active: isActive,
      align,
      open: chip.open,
      onOpenChange: chip.onOpenChange,
      onClear: clearable ? () => onChange("") : void 0,
      children: /* @__PURE__ */ (0, import_jsx_runtime81.jsx)("div", { className: cn("max-h-64 w-52 p-1.5", FILTER_SCROLL_AREA), children: options.map((option) => /* @__PURE__ */ (0, import_jsx_runtime81.jsxs)(
        Button,
        {
          type: "button",
          variant: "ghost",
          size: "sm",
          onClick: () => {
            onChange(option.value);
            chip.onOpenChange(false);
          },
          className: cn(
            "w-full justify-start rounded-md px-2 py-1.5 text-[12.5px] font-normal",
            option.value === value && "bg-primary/10 font-medium text-primary"
          ),
          children: [
            option.icon,
            /* @__PURE__ */ (0, import_jsx_runtime81.jsx)("span", { className: "truncate", children: option.label })
          ]
        },
        option.value
      )) })
    }
  );
}
var DEFAULT_RANGE_FROM_TIME = "00:00";
var DEFAULT_RANGE_TO_TIME = "23:59";
var EMPTY_RELATIVE_RANGE = {
  weeks: "",
  days: "",
  hours: "",
  minutes: ""
};
var RELATIVE_UNITS = [
  { key: "weeks", label: "Weeks", seconds: 7 * 24 * 60 * 60 },
  { key: "days", label: "Days", seconds: 24 * 60 * 60 },
  { key: "hours", label: "Hours", seconds: 60 * 60 },
  { key: "minutes", label: "Minutes", seconds: 60 }
];
function relativeRangeSeconds(value) {
  return RELATIVE_UNITS.reduce((total, unit) => {
    const parsed = parseInt(value[unit.key] || "0", 10);
    return total + (Number.isNaN(parsed) ? 0 : parsed) * unit.seconds;
  }, 0);
}
function hasRelativeRange(value) {
  return !!value && relativeRangeSeconds(value) > 0;
}
function relativeRangeToMillis(value) {
  const seconds = relativeRangeSeconds(value);
  if (seconds <= 0) return null;
  const endTime = Date.now();
  return { startTime: endTime - seconds * 1e3, endTime };
}
function relativeRangeLabel(value) {
  const parts = RELATIVE_UNITS.flatMap((unit) => {
    const n = parseInt(value[unit.key] || "0", 10);
    return !n || Number.isNaN(n) ? [] : [`${n}${unit.key[0]}`];
  });
  return parts.length ? `Last ${parts.join(" ")}` : "";
}
var clockLabel = (hhmm) => {
  const [h = 0, m = 0] = hhmm.split(":").map((n) => parseInt(n, 10) || 0);
  const hour = h % 12 === 0 ? 12 : h % 12;
  return `${hour}:${String(m).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`;
};
var rangeEndLabel = (key, clock) => clock ? `${rangeDayLabel(key)}, ${clockLabel(clock)}` : rangeDayLabel(key);
var toRangeKey = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
var fromRangeKey = (key) => {
  const m = key.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  return m ? new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3])) : void 0;
};
var rangeDayLabel = (key) => {
  const date = fromRangeKey(key);
  return date ? formatDateOnly(date) : key;
};
function RangeEndTab({
  label,
  day,
  time,
  active,
  onSelect
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime81.jsx)(
    Button,
    {
      type: "button",
      variant: "ghost",
      onClick: onSelect,
      "aria-pressed": active,
      className: cn(
        "h-auto min-w-0 justify-start rounded-md border px-2.5 py-1.5 text-left",
        active ? "border-primary/60 bg-primary/5 hover:bg-primary/5" : "border-border"
      ),
      children: /* @__PURE__ */ (0, import_jsx_runtime81.jsxs)("span", { className: "flex min-w-0 flex-col items-start gap-0.5", children: [
        /* @__PURE__ */ (0, import_jsx_runtime81.jsx)(
          "span",
          {
            className: cn(
              "text-[11px] font-medium",
              active ? "text-primary" : "text-muted-foreground"
            ),
            children: label
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime81.jsx)(
          "span",
          {
            className: cn(
              "max-w-full truncate text-[12.5px] font-normal tabular-nums",
              day ? "text-foreground" : "text-muted-foreground"
            ),
            children: day ? rangeEndLabel(day, time) : "Pick a date"
          }
        )
      ] })
    }
  );
}
var HOUR_ITEMS = Array.from({ length: 12 }, (_, i) => i);
var MINUTE_ITEMS = Array.from({ length: 60 }, (_, i) => i);
var pad22 = (n) => String(n).padStart(2, "0");
var clockParts = (hhmm) => {
  const [h = 0, m = 0] = hhmm.split(":").map((n) => parseInt(n, 10) || 0);
  return { h, m };
};
var RANGE_TIME_COL_H = 248;
function DateRangeFilterChip({
  chipKey = "date",
  label = "Date",
  value,
  onChange,
  relativeValue,
  onRelativeChange,
  min,
  max,
  outOfRangeHint,
  withTime = false,
  align = "start",
  open,
  onOpenChange
}) {
  const chip = useFilterChipState(chipKey, { open, onOpenChange });
  const [draft, setDraft] = (0, import_react20.useState)(value);
  const [relativeDraft, setRelativeDraft] = (0, import_react20.useState)(
    relativeValue ?? EMPTY_RELATIVE_RANGE
  );
  const [activeEnd, setActiveEnd] = (0, import_react20.useState)("from");
  const [nextPick, setNextPick] = (0, import_react20.useState)("from");
  const focusEnd = (end) => {
    setActiveEnd(end);
    setNextPick(end);
  };
  const supportsRelative = !!onRelativeChange;
  const [mode, setMode] = (0, import_react20.useState)(
    hasRelativeRange(relativeValue) ? "relative" : "absolute"
  );
  const relativeLabel = hasRelativeRange(relativeValue) ? relativeRangeLabel(relativeValue) : "";
  const isActive = !!(value.from && value.to) || !!relativeLabel;
  const isPartial = !!draft.from !== !!draft.to;
  const isComplete = !!draft.from && !!draft.to;
  const [month, setMonth] = (0, import_react20.useState)(void 0);
  const minDate = min ? fromRangeKey(min) : void 0;
  const maxDate = max ? fromRangeKey(max) : void 0;
  const outside = (d) => !!d && (!!min && d < min || !!max && d > max);
  const outOfRange = outside(draft.from) || outside(draft.to);
  const emptyRange = { from: "", to: "" };
  const isRelative = supportsRelative && mode === "relative";
  const draftFromTime = draft.fromTime || DEFAULT_RANGE_FROM_TIME;
  const draftToTime = draft.toTime || DEFAULT_RANGE_TO_TIME;
  const clocksInvalid = withTime && isComplete && draft.from === draft.to && draftToTime < draftFromTime;
  const appliedDraft = withTime ? {
    from: draft.from,
    to: draft.to,
    fromTime: draftFromTime,
    toTime: draftToTime
  } : { from: draft.from, to: draft.to };
  const shownTimes = (r) => {
    if (!withTime) return [];
    const f = r.fromTime || DEFAULT_RANGE_FROM_TIME;
    const t = r.toTime || DEFAULT_RANGE_TO_TIME;
    return f === DEFAULT_RANGE_FROM_TIME && t === DEFAULT_RANGE_TO_TIME ? [] : [f, t];
  };
  const [labelFromTime, labelToTime] = shownTimes(value);
  const pickDay = (day) => {
    if (nextPick === "to" && draft.from && day >= draft.from) {
      setDraft((prev) => ({ ...prev, to: day }));
      setActiveEnd("to");
      setNextPick("from");
      return;
    }
    setDraft((prev) => ({
      ...prev,
      from: day,
      to: prev.to && prev.to >= day ? prev.to : ""
    }));
    setActiveEnd("from");
    setNextPick("to");
  };
  const commit = (range, relative) => {
    onChange(range);
    onRelativeChange?.(relative);
    setDraft(range);
    setRelativeDraft(relative);
    chip.onOpenChange(false);
  };
  return /* @__PURE__ */ (0, import_jsx_runtime81.jsxs)(
    FilterChip,
    {
      chipKey,
      label: relativeLabel ? `${label}: ${relativeLabel}` : isActive ? `${label}: ${rangeEndLabel(value.from, labelFromTime)} \u2192 ${rangeEndLabel(value.to, labelToTime)}` : label,
      active: isActive,
      align,
      open: chip.open,
      onOpenChange: chip.onOpenChange,
      onOpen: () => {
        setDraft(value);
        focusEnd("from");
        setMonth(fromRangeKey(value.to) ?? fromRangeKey(value.from) ?? maxDate);
        setRelativeDraft(relativeValue ?? EMPTY_RELATIVE_RANGE);
        setMode(hasRelativeRange(relativeValue) ? "relative" : "absolute");
      },
      onClear: () => {
        onChange(emptyRange);
        onRelativeChange?.(EMPTY_RELATIVE_RANGE);
        setDraft(emptyRange);
        setRelativeDraft(EMPTY_RELATIVE_RANGE);
      },
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime81.jsxs)(
          "div",
          {
            className: cn(
              "space-y-3 p-3",
              // The calendar keeps its 296px; antd's time columns sit beside it.
              withTime ? "w-[31.5rem]" : "w-80"
            ),
            children: [
              supportsRelative ? /* @__PURE__ */ (0, import_jsx_runtime81.jsx)(
                Tabs,
                {
                  value: mode,
                  onValueChange: (v) => setMode(v),
                  children: /* @__PURE__ */ (0, import_jsx_runtime81.jsxs)(TabsList, { className: "w-full", children: [
                    /* @__PURE__ */ (0, import_jsx_runtime81.jsx)(TabsTrigger, { value: "absolute", className: "flex-1", children: "Date range" }),
                    /* @__PURE__ */ (0, import_jsx_runtime81.jsx)(TabsTrigger, { value: "relative", className: "flex-1", children: "Last\u2026" })
                  ] })
                }
              ) : null,
              isRelative ? /* @__PURE__ */ (0, import_jsx_runtime81.jsx)("div", { className: "grid grid-cols-2 gap-2", children: RELATIVE_UNITS.map((unit) => /* @__PURE__ */ (0, import_jsx_runtime81.jsxs)("label", { className: "space-y-1.5", children: [
                /* @__PURE__ */ (0, import_jsx_runtime81.jsx)("span", { className: "text-[11px] font-medium text-muted-foreground", children: unit.label }),
                /* @__PURE__ */ (0, import_jsx_runtime81.jsx)(
                  Input,
                  {
                    type: "number",
                    min: 0,
                    inputMode: "numeric",
                    placeholder: "0",
                    value: relativeDraft[unit.key],
                    onChange: (e) => setRelativeDraft((prev) => ({
                      ...prev,
                      [unit.key]: e.target.value
                    })),
                    className: "h-8 text-[12.5px]"
                  }
                )
              ] }, unit.key)) }) : /* @__PURE__ */ (0, import_jsx_runtime81.jsxs)(import_jsx_runtime81.Fragment, { children: [
                withTime ? /* @__PURE__ */ (0, import_jsx_runtime81.jsxs)("div", { className: "grid grid-cols-2 gap-2", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime81.jsx)(
                    RangeEndTab,
                    {
                      label: "Start",
                      day: draft.from,
                      time: draftFromTime,
                      active: activeEnd === "from",
                      onSelect: () => focusEnd("from")
                    }
                  ),
                  /* @__PURE__ */ (0, import_jsx_runtime81.jsx)(
                    RangeEndTab,
                    {
                      label: "End",
                      day: draft.to,
                      time: draftToTime,
                      active: activeEnd === "to",
                      onSelect: () => focusEnd("to")
                    }
                  )
                ] }) : null,
                /* @__PURE__ */ (0, import_jsx_runtime81.jsxs)("div", { className: "flex items-start gap-2", children: [
                  /* @__PURE__ */ (0, import_jsx_runtime81.jsx)("div", { className: "w-[296px] shrink-0", children: /* @__PURE__ */ (0, import_jsx_runtime81.jsx)(
                    Calendar,
                    {
                      mode: "range",
                      fullWidth: true,
                      className: "bg-transparent p-0",
                      month,
                      onMonthChange: setMonth,
                      startMonth: minDate,
                      endMonth: maxDate,
                      disabled: [
                        ...minDate ? [{ before: minDate }] : [],
                        ...maxDate ? [{ after: maxDate }] : []
                      ],
                      selected: {
                        from: fromRangeKey(draft.from),
                        to: fromRangeKey(draft.to)
                      },
                      onSelect: (_range, day) => pickDay(toRangeKey(day))
                    }
                  ) }),
                  withTime ? /* @__PURE__ */ (0, import_jsx_runtime81.jsx)("div", { className: "flex self-stretch", children: (() => {
                    const clock = activeEnd === "from" ? draftFromTime : draftToTime;
                    const { h, m } = clockParts(clock);
                    const setClock = (nh, nm) => {
                      const next = `${pad22(nh)}:${pad22(nm)}`;
                      setDraft(
                        (prev) => activeEnd === "from" ? { ...prev, fromTime: next } : { ...prev, toTime: next }
                      );
                    };
                    const pm = h >= 12;
                    return /* @__PURE__ */ (0, import_jsx_runtime81.jsxs)(import_jsx_runtime81.Fragment, { children: [
                      /* @__PURE__ */ (0, import_jsx_runtime81.jsx)(
                        TimeColumn,
                        {
                          label: "Hr",
                          items: HOUR_ITEMS,
                          selected: h % 12,
                          render: (x) => pad22(x === 0 ? 12 : x),
                          onSelect: (x) => setClock(pm ? x + 12 : x, m),
                          height: RANGE_TIME_COL_H,
                          tone: "subtle"
                        }
                      ),
                      /* @__PURE__ */ (0, import_jsx_runtime81.jsx)(
                        TimeColumn,
                        {
                          label: "Min",
                          items: MINUTE_ITEMS,
                          selected: m,
                          render: pad22,
                          onSelect: (x) => setClock(h, x),
                          height: RANGE_TIME_COL_H,
                          tone: "subtle"
                        }
                      ),
                      /* @__PURE__ */ (0, import_jsx_runtime81.jsx)(
                        TimeColumn,
                        {
                          label: "AM/PM",
                          items: ["AM", "PM"],
                          selected: pm ? "PM" : "AM",
                          onSelect: (x) => setClock(h % 12 + (x === "PM" ? 12 : 0), m),
                          height: RANGE_TIME_COL_H,
                          tone: "subtle"
                        }
                      )
                    ] });
                  })() }) : null
                ] }),
                withTime ? null : /* @__PURE__ */ (0, import_jsx_runtime81.jsx)("p", { className: "text-[11px] text-muted-foreground", children: isComplete ? draft.from === draft.to ? rangeDayLabel(draft.from) : `${rangeDayLabel(draft.from)} \u2013 ${rangeDayLabel(draft.to)}` : isPartial ? "Pick the other end of the range." : "Pick a start and an end date." }),
                clocksInvalid ? /* @__PURE__ */ (0, import_jsx_runtime81.jsx)("p", { className: "text-[11px] text-destructive", children: "The end time must be after the start time." }) : null,
                outOfRange && outOfRangeHint ? /* @__PURE__ */ (0, import_jsx_runtime81.jsx)("p", { className: "text-[11px] text-destructive", children: outOfRangeHint }) : null
              ] })
            ]
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime81.jsx)(
          FilterChipActions,
          {
            onClear: () => {
              onChange(emptyRange);
              onRelativeChange?.(EMPTY_RELATIVE_RANGE);
              setDraft(emptyRange);
              setRelativeDraft(EMPTY_RELATIVE_RANGE);
              focusEnd("from");
            },
            clearDisabled: !draft.from && !draft.to && !hasRelativeRange(relativeDraft) && !value.from && !value.to && !relativeLabel,
            applyDisabled: isRelative ? !hasRelativeRange(relativeDraft) : !isComplete || outOfRange || clocksInvalid,
            onApply: () => isRelative ? commit(emptyRange, relativeDraft) : commit(appliedDraft, EMPTY_RELATIVE_RANGE)
          }
        )
      ]
    }
  );
}
var monthKey = (year, monthIndex) => `${year}-${String(monthIndex + 1).padStart(2, "0")}`;
var yearOf = (monthKeyValue) => Number(monthKeyValue.slice(0, 4));
function MonthRangeFilterChip({
  chipKey,
  label = "Period",
  bounds,
  value,
  defaultRange,
  monthsWithData,
  onChange
}) {
  const chip = useFilterChipState(chipKey ?? label);
  const minYear = yearOf(bounds.start);
  const maxYear = yearOf(bounds.end);
  const [draft, setDraft] = (0, import_react20.useState)(value);
  const [awaitingEnd, setAwaitingEnd] = (0, import_react20.useState)(false);
  const [year, setYear] = (0, import_react20.useState)(() => yearOf(value.end) || maxYear);
  const isDefault = value.start === defaultRange.start && value.end === defaultRange.end;
  const pick = (month) => {
    if (!awaitingEnd) {
      setDraft({ start: month, end: month });
      setAwaitingEnd(true);
      return;
    }
    setDraft(
      (prev) => month < prev.start ? { start: month, end: prev.end } : { start: prev.start, end: month }
    );
    setAwaitingEnd(false);
  };
  const reset = () => {
    setDraft(defaultRange);
    setAwaitingEnd(false);
  };
  const summary = `${formatMonthLabel(draft.start)} \u2013 ${formatMonthLabel(draft.end)}`;
  return /* @__PURE__ */ (0, import_jsx_runtime81.jsxs)(
    Popover,
    {
      open: chip.open,
      onOpenChange: (next) => {
        chip.onOpenChange(next);
        if (next) {
          setDraft(value);
          setAwaitingEnd(false);
          setYear(yearOf(value.end) || maxYear);
        }
      },
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime81.jsx)(FilterChipShell, { active: true, children: /* @__PURE__ */ (0, import_jsx_runtime81.jsx)(PopoverTrigger, { asChild: true, children: /* @__PURE__ */ (0, import_jsx_runtime81.jsx)(
          FilterChipLabelTrigger,
          {
            label: `${label}: ${formatMonthLabel(value.start)} \u2013 ${formatMonthLabel(value.end)}`,
            active: true
          }
        ) }) }),
        /* @__PURE__ */ (0, import_jsx_runtime81.jsxs)(
          PopoverContent,
          {
            align: "end",
            className: "w-60 p-3",
            onCloseAutoFocus: chip.onCloseAutoFocus,
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime81.jsxs)("div", { className: "flex items-center justify-between", children: [
                /* @__PURE__ */ (0, import_jsx_runtime81.jsx)(
                  IconButton,
                  {
                    "aria-label": "Previous year",
                    variant: "ghost",
                    size: "xs",
                    disabled: year <= minYear,
                    onClick: () => setYear((prev) => prev - 1),
                    children: /* @__PURE__ */ (0, import_jsx_runtime81.jsx)(import_lucide_react44.ChevronLeft, { className: "h-3.5 w-3.5" })
                  }
                ),
                /* @__PURE__ */ (0, import_jsx_runtime81.jsx)("span", { className: "text-[12.5px] font-semibold text-foreground", children: year }),
                /* @__PURE__ */ (0, import_jsx_runtime81.jsx)(
                  IconButton,
                  {
                    "aria-label": "Next year",
                    variant: "ghost",
                    size: "xs",
                    disabled: year >= maxYear,
                    onClick: () => setYear((prev) => prev + 1),
                    children: /* @__PURE__ */ (0, import_jsx_runtime81.jsx)(import_lucide_react44.ChevronRight, { className: "h-3.5 w-3.5" })
                  }
                )
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime81.jsx)("div", { className: "mt-2 grid grid-cols-4 gap-1", children: MONTHS_SHORT.map((monthLabel, index) => {
                const monthValue = monthKey(year, index);
                const inBounds = monthValue >= bounds.start && monthValue <= bounds.end;
                const isEdge = monthValue === draft.start || monthValue === draft.end;
                const isBetween = monthValue > draft.start && monthValue < draft.end;
                const hasData = monthsWithData.has(monthValue);
                return /* @__PURE__ */ (0, import_jsx_runtime81.jsxs)(
                  Button,
                  {
                    type: "button",
                    variant: isEdge ? "primary" : "ghost",
                    size: "sm",
                    disabled: !inBounds,
                    "aria-pressed": isEdge || isBetween,
                    "aria-label": `${monthLabel} ${year}${hasData ? ", has receipts" : ""}`,
                    onClick: () => pick(monthValue),
                    className: cn(
                      "relative h-auto min-h-0 w-full justify-center rounded-md px-0 pb-2.5 pt-1.5 text-[12px]",
                      !isEdge && "text-foreground hover:bg-muted/60",
                      isBetween && "bg-primary/15 text-primary"
                    ),
                    children: [
                      monthLabel,
                      hasData && /* @__PURE__ */ (0, import_jsx_runtime81.jsx)(
                        "span",
                        {
                          "aria-hidden": true,
                          className: cn(
                            "absolute bottom-1 left-1/2 size-1 -translate-x-1/2 rounded-full",
                            isEdge ? "bg-primary-foreground" : "bg-primary"
                          )
                        }
                      )
                    ]
                  },
                  monthValue
                );
              }) }),
              /* @__PURE__ */ (0, import_jsx_runtime81.jsx)(
                "p",
                {
                  className: "mt-2 truncate text-[11px] text-muted-foreground",
                  title: summary,
                  children: awaitingEnd ? `${formatMonthLabel(draft.start)} \u2013 pick an end month` : summary
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime81.jsx)(Separator, { className: "my-2" }),
              /* @__PURE__ */ (0, import_jsx_runtime81.jsxs)("div", { className: "flex items-center justify-between gap-2", children: [
                /* @__PURE__ */ (0, import_jsx_runtime81.jsx)(
                  Button,
                  {
                    variant: "ghost",
                    size: "sm",
                    leftIcon: /* @__PURE__ */ (0, import_jsx_runtime81.jsx)(import_lucide_react44.X, { className: "h-3 w-3" }),
                    onClick: reset,
                    disabled: isDefault && draft.start === defaultRange.start && draft.end === defaultRange.end,
                    className: "text-muted-foreground hover:text-foreground",
                    children: "Reset"
                  }
                ),
                /* @__PURE__ */ (0, import_jsx_runtime81.jsx)(
                  Button,
                  {
                    variant: "primary",
                    size: "sm",
                    onClick: () => {
                      onChange(draft);
                      chip.onOpenChange(false);
                    },
                    children: "Apply"
                  }
                )
              ] })
            ]
          }
        )
      ]
    }
  );
}
function TextFilterChip({
  chipKey,
  label = "Text",
  value,
  onChange,
  fieldLabel,
  placeholder,
  hint,
  inputMode = "text",
  align = "start",
  open,
  onOpenChange
}) {
  const key = chipKey ?? label;
  const chip = useFilterChipState(key, { open, onOpenChange });
  const [draft, setDraft] = (0, import_react20.useState)(value);
  const isActive = !!value.trim();
  const apply = () => {
    onChange(draft.trim());
    chip.onOpenChange(false);
  };
  return /* @__PURE__ */ (0, import_jsx_runtime81.jsxs)(
    FilterChip,
    {
      chipKey: key,
      label: isActive ? `${label}: ${value.trim()}` : label,
      active: isActive,
      align,
      open: chip.open,
      onOpenChange: chip.onOpenChange,
      onOpen: () => setDraft(value),
      onClear: () => {
        onChange("");
        setDraft("");
      },
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime81.jsxs)("div", { className: "w-64 space-y-1.5 p-3", children: [
          /* @__PURE__ */ (0, import_jsx_runtime81.jsx)("p", { className: "text-[11px] font-medium text-muted-foreground", children: fieldLabel ?? `${label} contains` }),
          /* @__PURE__ */ (0, import_jsx_runtime81.jsx)(
            Input,
            {
              type: "text",
              inputMode,
              autoComplete: "off",
              placeholder,
              value: draft,
              onChange: (e) => setDraft(e.target.value),
              onKeyDown: (e) => {
                if (e.key !== "Enter") return;
                e.preventDefault();
                apply();
              },
              className: "h-8 text-[12.5px]"
            }
          ),
          hint ? /* @__PURE__ */ (0, import_jsx_runtime81.jsx)("p", { className: "text-[11px] text-muted-foreground", children: hint }) : null
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime81.jsx)(
          FilterChipActions,
          {
            onClear: () => {
              onChange("");
              setDraft("");
            },
            clearDisabled: !draft && !value,
            onApply: apply
          }
        )
      ]
    }
  );
}
function NumberRangeFilterChip({
  chipKey = "amount",
  label = "Amount",
  value,
  onChange,
  prefix,
  hint,
  align = "start",
  open,
  onOpenChange
}) {
  const chip = useFilterChipState(chipKey, { open, onOpenChange });
  const [draft, setDraft] = (0, import_react20.useState)(value);
  const isActive = !!(value.min || value.max);
  const inverted = !!draft.min && !!draft.max && Number(draft.min) > Number(draft.max);
  return /* @__PURE__ */ (0, import_jsx_runtime81.jsxs)(
    FilterChip,
    {
      chipKey,
      label,
      active: isActive,
      align,
      open: chip.open,
      onOpenChange: chip.onOpenChange,
      onOpen: () => setDraft(value),
      onClear: () => {
        onChange({ min: "", max: "" });
        setDraft({ min: "", max: "" });
      },
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime81.jsxs)("div", { className: "w-56 space-y-3 p-3", children: [
          ["min", "max"].map((end) => /* @__PURE__ */ (0, import_jsx_runtime81.jsxs)("label", { className: "block space-y-1", children: [
            /* @__PURE__ */ (0, import_jsx_runtime81.jsx)("span", { className: "text-[11px] font-medium capitalize text-muted-foreground", children: end }),
            /* @__PURE__ */ (0, import_jsx_runtime81.jsxs)("div", { className: "relative", children: [
              prefix ? /* @__PURE__ */ (0, import_jsx_runtime81.jsx)("span", { className: "pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-[12.5px] text-muted-foreground", children: prefix }) : null,
              /* @__PURE__ */ (0, import_jsx_runtime81.jsx)(
                Input,
                {
                  type: "number",
                  inputMode: "decimal",
                  value: draft[end],
                  onChange: (e) => setDraft((d) => ({ ...d, [end]: e.target.value })),
                  className: cn("h-8 text-[12.5px]", prefix && "pl-6")
                }
              )
            ] })
          ] }, end)),
          inverted ? /* @__PURE__ */ (0, import_jsx_runtime81.jsx)("p", { className: "text-[11px] text-destructive", children: "Min must not exceed max." }) : hint ? /* @__PURE__ */ (0, import_jsx_runtime81.jsx)("p", { className: "text-[11px] text-muted-foreground", children: hint }) : null
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime81.jsx)(
          FilterChipActions,
          {
            onClear: () => {
              const empty = { min: "", max: "" };
              onChange(empty);
              setDraft(empty);
            },
            clearDisabled: !draft.min && !draft.max && !value.min && !value.max,
            applyDisabled: inverted,
            onApply: () => {
              onChange(draft);
              chip.onOpenChange(false);
            }
          }
        )
      ]
    }
  );
}
function AddFilterMenu({
  chipKey = "__add-filter",
  filters,
  visibleKeys = [],
  onAddFilter,
  onRemoveFilter,
  onSelectValue,
  label = "Filter",
  align = "start",
  open: controlledOpen,
  onOpenChange: controlledOnOpenChange
}) {
  const { open, onOpenChange, onCloseAutoFocus } = useFilterChipState(chipKey, {
    open: controlledOpen,
    onOpenChange: controlledOnOpenChange
  });
  const [query, setQuery] = (0, import_react20.useState)("");
  const [storedCursor, setCursor] = (0, import_react20.useState)(0);
  const listRef = (0, import_react20.useRef)(null);
  const listId = (0, import_react20.useId)();
  const q = query.trim().toLowerCase();
  const rows = (0, import_react20.useMemo)(() => {
    const out = [];
    if (q) {
      const valueMatches = filters.flatMap(
        (f) => (f.options ?? []).filter((o) => o.label.toLowerCase().includes(q)).map((option) => ({ filter: f, option }))
      );
      if (valueMatches.length && onSelectValue) {
        out.push({ kind: "heading", id: "h-values", text: "Values" });
        for (const { filter, option } of valueMatches.slice(0, 20)) {
          out.push({
            kind: "value",
            id: `v-${filter.key}-${option.value}`,
            filter,
            option
          });
        }
      }
      const nameMatches = filters.filter(
        (f) => f.label.toLowerCase().includes(q)
      );
      if (nameMatches.length) {
        out.push({ kind: "heading", id: "h-fields", text: "Filters" });
        for (const filter of nameMatches) {
          out.push({ kind: "filter", id: `f-${filter.key}`, filter });
        }
      }
      return out;
    }
    out.push({
      kind: "heading",
      id: "h-all",
      text: onRemoveFilter ? "Show filters" : "All filters"
    });
    for (const filter of filters) {
      out.push({ kind: "filter", id: `f-${filter.key}`, filter });
    }
    return out;
  }, [filters, q, onSelectValue, onRemoveFilter]);
  const selectable = (0, import_react20.useMemo)(
    () => rows.map((r, i) => r.kind === "heading" ? -1 : i).filter((i) => i >= 0),
    [rows]
  );
  const cursor = selectable.includes(storedCursor) ? storedCursor : selectable[0] ?? -1;
  (0, import_react20.useEffect)(() => {
    if (cursor < 0) return;
    listRef.current?.querySelector(`[data-row-index="${cursor}"]`)?.scrollIntoView({ block: "nearest" });
  }, [cursor]);
  const choose = (row) => {
    if (row.kind === "value") {
      onSelectValue?.(row.filter.key, row.option.value);
      onAddFilter(row.filter.key);
      onOpenChange(false);
      setQuery("");
      return;
    }
    if (row.kind !== "filter") return;
    if (onRemoveFilter && visibleKeys.includes(row.filter.key)) {
      onRemoveFilter(row.filter.key);
    } else {
      onAddFilter(row.filter.key);
      if (!onRemoveFilter) {
        onOpenChange(false);
        setQuery("");
      }
    }
  };
  const moveCursor = (delta) => {
    if (!selectable.length) return;
    const at = selectable.indexOf(cursor);
    const next = selectable[(at + delta + selectable.length) % selectable.length];
    setCursor(next);
  };
  const onKeyDown = (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      moveCursor(1);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      moveCursor(-1);
    } else if (e.key === "Enter") {
      const row = rows[cursor];
      if (!row || row.kind === "heading") return;
      e.preventDefault();
      choose(row);
    }
  };
  const activeCount = filters.filter((f) => (f.activeCount ?? 0) > 0).length;
  return /* @__PURE__ */ (0, import_jsx_runtime81.jsxs)(
    Popover,
    {
      open,
      onOpenChange: (next) => {
        onOpenChange(next);
        if (next) setQuery("");
      },
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime81.jsx)(FilterChipShell, { active: false, children: /* @__PURE__ */ (0, import_jsx_runtime81.jsx)(PopoverTrigger, { asChild: true, children: /* @__PURE__ */ (0, import_jsx_runtime81.jsx)(
          FilterChipLabelTrigger,
          {
            label,
            active: false,
            rightIcon: /* @__PURE__ */ (0, import_jsx_runtime81.jsx)(import_lucide_react44.SlidersHorizontal, { className: "h-3 w-3" }),
            "aria-label": activeCount > 0 ? `${label}. ${activeCount} filters applied.` : label
          }
        ) }) }),
        /* @__PURE__ */ (0, import_jsx_runtime81.jsxs)(
          PopoverContent,
          {
            align,
            className: cn("w-72 p-0", POPOVER_FIT),
            onKeyDown,
            onCloseAutoFocus,
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime81.jsxs)("div", { className: "flex h-10 shrink-0 items-center gap-2 border-b border-border px-3", children: [
                /* @__PURE__ */ (0, import_jsx_runtime81.jsx)(
                  import_lucide_react44.Search,
                  {
                    className: "size-3.5 shrink-0 text-muted-foreground",
                    "aria-hidden": true
                  }
                ),
                /* @__PURE__ */ (0, import_jsx_runtime81.jsx)(
                  "input",
                  {
                    autoFocus: true,
                    value: query,
                    onChange: (e) => setQuery(e.target.value),
                    placeholder: "Search filters and values",
                    "aria-controls": listId,
                    "aria-activedescendant": cursor >= 0 ? `${listId}-${cursor}` : void 0,
                    className: "h-full flex-1 bg-transparent text-[12.5px] outline-none placeholder:text-muted-foreground"
                  }
                )
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime81.jsx)(
                "div",
                {
                  ref: listRef,
                  id: listId,
                  role: "listbox",
                  className: cn("max-h-80 p-1", FILTER_SCROLL_AREA),
                  children: rows.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime81.jsxs)("p", { className: "px-2 py-6 text-center text-[12.5px] text-muted-foreground", children: [
                    "Nothing matches \u201C",
                    query,
                    "\u201D."
                  ] }) : rows.map(
                    (row, i) => row.kind === "heading" ? /* @__PURE__ */ (0, import_jsx_runtime81.jsx)(
                      "div",
                      {
                        className: "px-2 pb-1 pt-2 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground",
                        children: row.text
                      },
                      row.id
                    ) : /* @__PURE__ */ (0, import_jsx_runtime81.jsx)(
                      "div",
                      {
                        id: `${listId}-${i}`,
                        "data-row-index": i,
                        role: "option",
                        "aria-selected": i === cursor,
                        onMouseEnter: () => setCursor(i),
                        onClick: () => choose(row),
                        className: cn(
                          "flex cursor-pointer select-none items-center gap-2 rounded-md px-2 py-1.5 text-[12.5px] text-foreground",
                          i === cursor && "bg-muted"
                        ),
                        children: row.kind === "value" ? /* @__PURE__ */ (0, import_jsx_runtime81.jsxs)(import_jsx_runtime81.Fragment, { children: [
                          row.option.icon,
                          /* @__PURE__ */ (0, import_jsx_runtime81.jsx)("span", { className: "min-w-0 flex-1 truncate", children: row.option.label }),
                          /* @__PURE__ */ (0, import_jsx_runtime81.jsx)("span", { className: "shrink-0 text-[11px] text-muted-foreground", children: row.filter.label })
                        ] }) : /* @__PURE__ */ (0, import_jsx_runtime81.jsxs)(import_jsx_runtime81.Fragment, { children: [
                          /* @__PURE__ */ (0, import_jsx_runtime81.jsx)("span", { className: "min-w-0 flex-1 truncate", children: row.filter.label }),
                          row.filter.activeCount ? /* @__PURE__ */ (0, import_jsx_runtime81.jsx)("span", { className: "shrink-0 rounded-full bg-primary/15 px-1.5 text-[10px] font-semibold tabular-nums text-primary", children: row.filter.activeCount }) : null,
                          visibleKeys.includes(row.filter.key) ? /* @__PURE__ */ (0, import_jsx_runtime81.jsx)(
                            import_lucide_react44.Check,
                            {
                              "aria-label": "Shown in the toolbar",
                              className: "h-3.5 w-3.5 shrink-0 text-primary"
                            }
                          ) : null
                        ] })
                      },
                      row.id
                    )
                  )
                }
              )
            ]
          }
        )
      ]
    }
  );
}
function FilterToolbar({
  search,
  chips,
  actions,
  className
}) {
  return (
    // `items-start` keeps the actions level with the FIRST line once the chips
    // wrap onto a second.
    /* @__PURE__ */ (0, import_jsx_runtime81.jsxs)("div", { className: cn("flex items-start gap-2 max-sm:flex-wrap", className), children: [
      /* @__PURE__ */ (0, import_jsx_runtime81.jsxs)("div", { className: "flex min-w-0 flex-1 flex-wrap items-center gap-2 max-sm:basis-full", children: [
        search ? /* @__PURE__ */ (0, import_jsx_runtime81.jsx)("div", { className: "contents max-sm:block max-sm:w-full max-sm:[&>*]:w-full", children: search }) : null,
        chips ? /* @__PURE__ */ (0, import_jsx_runtime81.jsx)(FilterChipGroup, { className: "contents", children: chips }) : null
      ] }),
      actions ? (
        // Below sm the actions take their own full-width line, so they wrap
        // inside it; shrink-0 alone kept the line as wide as all its buttons,
        // and three wide ones ran off a phone.
        /* @__PURE__ */ (0, import_jsx_runtime81.jsx)("div", { className: "flex min-h-8 shrink-0 flex-wrap items-center gap-2 max-sm:basis-full", children: actions })
      ) : null
    ] })
  );
}
function ToolbarButton({
  className,
  ...props
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime81.jsx)(
    Button,
    {
      type: "button",
      variant: "outline",
      size: "sm",
      className: cn(
        // Dark text and a visible lift: elevation.control's shadow-sm barely
        // reads at this compact size. Matches ColumnManager's trigger.
        "h-auto min-h-0 shrink-0 py-1 text-foreground shadow-[0_1px_2px_rgba(15,23,42,0.08),0_2px_8px_rgba(15,23,42,0.12)]",
        className
      ),
      ...props
    }
  );
}

// src/calendar-date-chip.tsx
var import_react21 = require("react");
var import_jsx_runtime82 = require("react/jsx-runtime");
var PICK_MODES = [
  { value: "single", label: "Single date" },
  { value: "range", label: "Date range" }
];
var toKey = (d) => {
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${month}-${day}`;
};
var fromKey = (key) => parseApiDate(key) ?? void 0;
function CalendarDateFilterChip({
  chipKey,
  label = "Date",
  value,
  onChange,
  presets,
  allowSingle: allowSingleProp = true,
  allowRange = true,
  min,
  max,
  clearable = true,
  formatLabel,
  numberOfMonths = 2,
  align = "start",
  open,
  onOpenChange
}) {
  const key = chipKey ?? label;
  const allowSingle = allowSingleProp || !allowRange;
  const showModeToggle = allowSingle && allowRange;
  const minDate = min ? fromKey(min) : void 0;
  const maxDate = max ? fromKey(max) : void 0;
  const disabledDays = [
    ...minDate ? [{ before: minDate }] : [],
    ...maxDate ? [{ after: maxDate }] : []
  ];
  const chip = useFilterChipState(key, { open, onOpenChange });
  const [mode, setMode] = (0, import_react21.useState)("single");
  const [singleDate, setSingleDate] = (0, import_react21.useState)(void 0);
  const [range, setRange] = (0, import_react21.useState)(void 0);
  const [presetDraft, setPresetDraft] = (0, import_react21.useState)("");
  const activePreset = presets?.find((p) => p.value === value?.preset);
  const isActive = !!value?.from;
  const chipLabel = !isActive ? label : formatLabel ? formatLabel(value) : activePreset ? `${label}: ${activePreset.label}` : value.to && value.to !== value.from ? `${label}: ${formatDateOnly(fromKey(value.from))} \u2013 ${formatDateOnly(fromKey(value.to))}` : `${label}: ${formatDateOnly(fromKey(value.from))}`;
  const reseed = () => {
    setPresetDraft(value?.preset ?? "");
    const from = value?.from ? fromKey(value.from) : void 0;
    const to = value?.to ? fromKey(value.to) : void 0;
    const isSpan = allowRange && !!value?.to && value.to !== value.from;
    setMode(isSpan || !allowSingle ? "range" : "single");
    setSingleDate(isSpan ? void 0 : from);
    setRange(isSpan ? { from, to } : void 0);
  };
  const clear = () => {
    onChange(void 0);
    setPresetDraft("");
    setSingleDate(void 0);
    setRange(void 0);
    setMode(allowSingle ? "single" : "range");
  };
  const apply = () => {
    if (presetDraft) {
      const chosen = presets?.find((p) => p.value === presetDraft);
      if (chosen) {
        const span = chosen.resolve();
        onChange({ preset: chosen.value, ...span });
      }
    } else if (mode === "single" && singleDate) {
      const k = toKey(singleDate);
      onChange({ preset: "", from: k, to: k });
    } else if (mode === "range" && range?.from) {
      const to = range.to ?? range.from;
      onChange({ preset: "", from: toKey(range.from), to: toKey(to) });
    } else {
      onChange(void 0);
    }
    chip.onOpenChange(false);
  };
  const hasDraft = !!presetDraft || !!singleDate || !!range?.from;
  return /* @__PURE__ */ (0, import_jsx_runtime82.jsxs)(
    FilterChip,
    {
      chipKey: key,
      label: chipLabel,
      active: isActive,
      align,
      open: chip.open,
      onOpenChange: chip.onOpenChange,
      onOpen: reseed,
      onClear: clearable ? clear : void 0,
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime82.jsxs)("div", { className: "w-auto p-3", children: [
          presets?.length ? /* @__PURE__ */ (0, import_jsx_runtime82.jsx)("div", { className: "mb-3 flex flex-wrap gap-1.5", children: presets.map((p) => /* @__PURE__ */ (0, import_jsx_runtime82.jsx)(
            Button,
            {
              type: "button",
              variant: "ghost",
              size: "sm",
              onClick: () => {
                const next = presetDraft === p.value ? "" : p.value;
                setPresetDraft(next);
                if (next) {
                  setSingleDate(void 0);
                  setRange(void 0);
                }
              },
              className: cn(
                "h-auto min-h-0 rounded-full border px-2.5 py-1 text-[11.5px] font-normal",
                presetDraft === p.value ? "border-primary bg-primary/10 font-medium text-primary" : "border-border text-muted-foreground hover:text-foreground"
              ),
              children: p.label
            },
            p.value
          )) }) : null,
          showModeToggle ? /* @__PURE__ */ (0, import_jsx_runtime82.jsx)("div", { className: "mb-3 flex items-center gap-1 rounded-lg border border-border bg-muted/50 p-1", children: PICK_MODES.map((m) => /* @__PURE__ */ (0, import_jsx_runtime82.jsx)(
            Button,
            {
              type: "button",
              variant: "ghost",
              size: "sm",
              onClick: () => setMode(m.value),
              className: cn(
                "h-auto min-h-0 flex-1 whitespace-nowrap rounded-md px-2.5 py-1.5 text-xs font-medium",
                mode === m.value ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"
              ),
              children: m.label
            },
            m.value
          )) }) : null,
          mode === "single" && allowSingle ? /* @__PURE__ */ (0, import_jsx_runtime82.jsx)(
            Calendar,
            {
              mode: "single",
              selected: singleDate,
              defaultMonth: singleDate ?? maxDate,
              disabled: disabledDays,
              onSelect: (d) => {
                setSingleDate(d);
                setPresetDraft("");
              },
              className: "bg-transparent p-0"
            }
          ) : /* @__PURE__ */ (0, import_jsx_runtime82.jsx)(
            Calendar,
            {
              mode: "range",
              selected: range,
              defaultMonth: range?.from ?? maxDate,
              disabled: disabledDays,
              onSelect: (r) => {
                setRange(r);
                setPresetDraft("");
              },
              numberOfMonths,
              className: "bg-transparent p-0"
            }
          )
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime82.jsx)(
          FilterChipActions,
          {
            onClear: clear,
            hideClear: !clearable,
            clearDisabled: !hasDraft && !isActive,
            applyDisabled: !hasDraft,
            onApply: apply
          }
        )
      ]
    }
  );
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  AddFilterMenu,
  Alert,
  AlertDescription,
  AlertTitle,
  AttentionListTemplate,
  Avatar,
  AvatarFallback,
  AvatarGroup,
  AvatarImage,
  AvatarTag,
  Badge,
  Banner,
  Blanket,
  Box,
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
  Button,
  ButtonGroup,
  COPY_BUTTON_COPIED_CLASSES,
  COUNTRIES,
  Calendar,
  CalendarDateFilterChip,
  CalendarDayButton,
  Callout,
  CalloutIcon,
  CalloutText,
  CalloutTitle,
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  CategoryBarChartTemplate,
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartSkeleton,
  ChartStyle,
  ChartTooltip,
  ChartTooltipContent,
  Checkbox,
  CheckboxSelect,
  CheckboxTree,
  Code,
  CodeBlock,
  ColumnManager,
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
  CopyButton,
  CopyableCell,
  CountrySelect,
  CurrencyAmountInput,
  DAYS_SHORT,
  DEFAULT_RANGE_FROM_TIME,
  DEFAULT_RANGE_TO_TIME,
  DashboardAreaChartTemplate,
  DataCardList,
  DataTable,
  DataTableCard,
  DatePicker,
  DateRangeFilterChip,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogPortal,
  DialogTitle,
  DialogTrigger,
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuPortal,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
  EMPTY_DATE,
  EMPTY_RELATIVE_RANGE,
  EmptyState,
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
  FieldTitle,
  FilterChip,
  FilterChipActions,
  FilterChipClearButton,
  FilterChipGroup,
  FilterChipLabelTrigger,
  FilterChipShell,
  FilterToolbar,
  Flag,
  FlagGroup,
  Flex,
  Form,
  FormControl,
  FormDescription,
  FormError,
  FormField,
  FormItem,
  FormLabel,
  Grid,
  GroupedBarChartTemplate,
  Heading,
  Hide,
  IconButton,
  Inline,
  InlineDialog,
  InlineDialogContent,
  InlineDialogTrigger,
  InlineEdit,
  Input,
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
  InputGroupTextarea,
  Label,
  Link,
  Lozenge,
  MONTHS_SHORT,
  Menu,
  MenuDivider,
  MenuItem,
  MenuSection,
  MetricSparklineCard,
  MetricText,
  MiniSparklineChartCard,
  MonthRangeFilterChip,
  NumberRangeFilterChip,
  OtpInput,
  PageHeader,
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
  PasswordInput,
  Popover,
  PopoverAnchor,
  PopoverContent,
  PopoverTrigger,
  Progress,
  ProgressIndicator,
  ProgressTracker,
  RadioGroup,
  RadioGroupItem,
  RankedBarListTemplate,
  RotatingSearchInput,
  SCROLL_FADE_X_CLASSES,
  ScrollArea,
  ScrollBar,
  ScrollLockTakeover,
  SectionMessage,
  SectionMessageActions,
  SectionMessageContent,
  SectionMessageTitle,
  SegmentedControl,
  SegmentedTabs,
  Select,
  SelectContent,
  SelectFilterChip,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectScrollDownButton,
  SelectScrollUpButton,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
  Separator,
  Shimmer,
  Show,
  SideNav,
  SideNavFooter,
  SideNavHeader,
  SideNavItem,
  SideNavSection,
  SingleSelect,
  SingleSelectFilterChip,
  Slider,
  Spinner,
  SplitButton,
  SplitButtonItem,
  Spotlight,
  SpotlightCard,
  Stack,
  StatCardSkeleton,
  StatusBadge,
  Switch,
  TableRowSkeleton,
  TableToolbarActions,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Tag,
  TagGroup,
  Text,
  TextFilterChip,
  Textarea,
  TimePicker,
  Toaster,
  ToolbarButton,
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
  UnderlineTabs,
  VisuallyHidden,
  applyColumnPreferences,
  cn,
  defaultOptionFilter,
  elevation,
  formatDateOnly,
  formatDateStamp,
  formatDateTime,
  formatMonthLabel,
  formatTime,
  formatTimeStamp,
  formatTimestamp,
  formatWeekdayDate,
  frozenColumn,
  getCheckboxTreeBranchKeys,
  hasRelativeRange,
  isScrollLocked,
  parseApiDate,
  relativeRangeToMillis,
  toast,
  useBreakpoint,
  useColumnPreferences,
  useFilterChipState,
  useFlagGroup,
  useForm,
  useScrollFade,
  useSpotlight
});
//# sourceMappingURL=index.cjs.map