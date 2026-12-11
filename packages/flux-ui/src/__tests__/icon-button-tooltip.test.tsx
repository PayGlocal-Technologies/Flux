import { describe, expect, it, beforeAll, vi } from "vitest";
import { render, screen, waitFor, fireEvent } from "@testing-library/react";
import { IconButton } from "../icon-button";

/**
 * IconButton used to copy its aria-label into a native `title`, the browser's
 * own tooltip, which also doubled up with any flux Tooltip wrapped around it.
 */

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

/** What the browser answers for :focus-visible on this button: true after
 *  Tab, false for focus moved by code after a pointer click. Set per test, as
 *  jsdom's own answer depends on the events earlier tests fired. */
const reportFocusVisible = (button: HTMLElement, visible: boolean) =>
  vi
    .spyOn(button, "matches")
    .mockImplementation((selector: string) =>
      selector === ":focus-visible" ? visible : Element.prototype.matches.call(button, selector)
    );

/** Keyboard focus. */
const open = (button: HTMLElement) => {
  reportFocusVisible(button, true);
  fireEvent.pointerEnter(button);
  fireEvent.focus(button);
};

describe("IconButton tooltip", () => {
  it("shows the aria-label in a flux tooltip, with no native title", async () => {
    render(<IconButton aria-label="Refresh">R</IconButton>);
    const button = screen.getByRole("button", { name: "Refresh" });
    expect(button.getAttribute("title")).toBeNull();
    open(button);
    await waitFor(() => expect(screen.getByRole("tooltip").textContent).toBe("Refresh"));
  });

  it("shows `tooltip` content over the aria-label", async () => {
    render(
      <IconButton aria-label="Download" tooltip="Download latest report">
        D
      </IconButton>
    );
    open(screen.getByRole("button", { name: "Download" }));
    await waitFor(() =>
      expect(screen.getByRole("tooltip").textContent).toBe("Download latest report")
    );
  });

  it("shows none with tooltip={false}", async () => {
    render(
      <IconButton aria-label="Close" tooltip={false}>
        X
      </IconButton>
    );
    const button = screen.getByRole("button", { name: "Close" });
    open(button);
    // Give a tooltip the chance to open before asserting it did not.
    await new Promise((r) => setTimeout(r, 300));
    expect(screen.queryByRole("tooltip")).toBeNull();
    expect(button.getAttribute("title")).toBeNull();
  });

  it("shows none for focus moved by code, as a Drawer does to its Close on open", async () => {
    render(<IconButton aria-label="Close">X</IconButton>);
    const button = screen.getByRole("button", { name: "Close" });
    reportFocusVisible(button, false);
    button.focus();
    await new Promise((r) => setTimeout(r, 300));
    expect(screen.queryByRole("tooltip")).toBeNull();
  });

  it("still shows on hover after focus moved by code", async () => {
    render(<IconButton aria-label="Close">X</IconButton>);
    const button = screen.getByRole("button", { name: "Close" });
    reportFocusVisible(button, false);
    button.focus();
    fireEvent.pointerMove(button, { pointerType: "mouse" });
    await waitFor(() => expect(screen.getByRole("tooltip").textContent).toBe("Close"));
  });
});
