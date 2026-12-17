import { beforeAll, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { PageHeaderActions, ToolbarActions, type ToolbarAction } from "../toolbar-actions";

beforeAll(() => {
  if (!(globalThis as any).PointerEvent) {
    class PE extends MouseEvent {
      pointerType: string;
      constructor(type: string, props: any = {}) {
        super(type, props);
        this.pointerType = props.pointerType ?? "mouse";
      }
    }
    (globalThis as any).PointerEvent = PE;
  }
  if (!(globalThis as any).ResizeObserver) {
    (globalThis as any).ResizeObserver = class {
      observe() {}
      unobserve() {}
      disconnect() {}
    };
  }
});

function press(el: Element) {
  fireEvent.pointerDown(el, { pointerType: "mouse", button: 0, bubbles: true });
  fireEvent.mouseDown(el, { button: 0, bubbles: true });
  fireEvent.pointerUp(el, { pointerType: "mouse", button: 0, bubbles: true });
  fireEvent.mouseUp(el, { button: 0, bubbles: true });
  fireEvent.click(el, { button: 0, bubbles: true });
}

const kebab = () => screen.queryByRole("button", { name: "More actions" });

describe("ToolbarActions", () => {
  it("keeps a lone action as a button, with no kebab", () => {
    render(<ToolbarActions actions={[{ key: "refresh", label: "Refresh", onClick: () => {} }]} />);
    expect(screen.getByRole("button", { name: "Refresh" })).toBeTruthy();
    expect(kebab()).toBeNull();
  });

  it("puts every action in the kebab, minding disabled, loading and hints", () => {
    const onRefresh = vi.fn();
    const actions: ToolbarAction[] = [
      { key: "refresh", label: "Refresh", onClick: onRefresh },
      { key: "report", label: "Report", onClick: () => {}, disabled: true, hint: "Pick a date first" },
      { key: "upload", label: "Upload", onClick: () => {}, isLoading: true },
      { key: "export", label: "Export", onClick: () => {}, hint: "Downloads a CSV" },
    ];
    render(<ToolbarActions actions={actions} columns={<span>Columns</span>} />);

    // Both layouts render (CSS shows one), and the column picker is in each.
    expect(screen.getAllByText("Columns")).toHaveLength(2);

    press(kebab()!);
    const menu = screen.getByRole("menu");
    const item = (name: string) => within(menu).getByRole("menuitem", { name: new RegExp(name) });

    expect(item("Report").getAttribute("aria-disabled")).toBe("true");
    expect(within(menu).getByText("Pick a date first")).toBeTruthy();
    // An available item's hint is hover help, which a menu has no room for.
    expect(within(menu).queryByText("Downloads a CSV")).toBeNull();
    expect(item("Upload").getAttribute("aria-disabled")).toBe("true");

    press(item("Refresh"));
    expect(onRefresh).toHaveBeenCalledTimes(1);
  });

  it("shows an action with items as a submenu in the kebab", () => {
    const onCustom = vi.fn();
    render(
      <ToolbarActions
        actions={[
          { key: "refresh", label: "Refresh", onClick: () => {} },
          {
            key: "risk",
            label: "Risk Report",
            items: [
              { key: "custom", label: "Custom Risk Report", onSelect: onCustom },
              { key: "masked", label: "Masked Risk Report", onSelect: () => {}, disabled: true },
            ],
          },
        ]}
      />
    );
    press(kebab()!);
    const trigger = within(screen.getByRole("menu")).getByRole("menuitem", { name: /Risk Report/ });
    expect(trigger.getAttribute("aria-haspopup")).toBe("menu");
    fireEvent.keyDown(trigger, { key: "ArrowRight" });
    press(screen.getByRole("menuitem", { name: "Custom Risk Report" }));
    expect(onCustom).toHaveBeenCalledTimes(1);
  });

  it("keeps primary header actions out of the kebab and collapses the rest", () => {
    const onEdit = vi.fn();
    render(
      <PageHeaderActions
        actions={[
          { key: "pay", label: "Initiate payout", primary: true, variant: "primary", onClick: () => {} },
          { key: "summary", label: "Currency summary", onClick: () => {} },
          { key: "edit", label: "Edit remitter details", onClick: onEdit },
        ]}
      />
    );
    press(kebab()!);
    const menu = screen.getByRole("menu");
    expect(within(menu).queryByRole("menuitem", { name: /Initiate payout/ })).toBeNull();
    press(within(menu).getByRole("menuitem", { name: /Edit remitter details/ }));
    expect(onEdit).toHaveBeenCalledTimes(1);
  });

  it("keeps a lone secondary header action as a button", () => {
    render(<PageHeaderActions actions={[{ key: "a", label: "History", onClick: () => {} }]} />);
    expect(kebab()).toBeNull();
  });
});
