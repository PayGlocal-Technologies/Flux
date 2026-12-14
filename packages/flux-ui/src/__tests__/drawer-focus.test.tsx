import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { Drawer, DrawerContent, DrawerTitle } from "../drawer";

describe("DrawerContent focus on open", () => {
  it("focuses the panel, not its first button, so the first Tab lands on that button", () => {
    render(
      <Drawer open>
        <DrawerContent aria-describedby={undefined}>
          <DrawerTitle>Details</DrawerTitle>
          <button type="button">Close</button>
        </DrawerContent>
      </Drawer>
    );
    expect(document.activeElement).toBe(screen.getByRole("dialog"));
  });

  it("leaves focus to a caller that handles onOpenAutoFocus", () => {
    render(
      <Drawer open>
        <DrawerContent
          aria-describedby={undefined}
          onOpenAutoFocus={(e) => {
            e.preventDefault();
            screen.getByRole("button", { name: "Save" }).focus();
          }}
        >
          <DrawerTitle>Edit</DrawerTitle>
          <button type="button">Close</button>
          <button type="button">Save</button>
        </DrawerContent>
      </Drawer>
    );
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "Save" }));
  });
});
