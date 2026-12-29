import * as React from "react";
import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { autoResizeStyle, Textarea } from "../textarea";

/**
 * `autoResize` is pure CSS: `field-sizing: content` with row limits in `lh`.
 * jsdom drops CSS it does not know (`field-sizing`, `lh`), so the sizing rules
 * are checked on the helper and the rendered element is checked for the rest.
 */

const box = () => screen.getByRole("textbox") as HTMLTextAreaElement;

describe("autoResizeStyle", () => {
  it("gives a plain textarea no sizing styles", () => {
    expect(autoResizeStyle(false, 3, 10)).toBeUndefined();
  });

  it("sizes to content with a floor in rows and no ceiling by default", () => {
    expect(autoResizeStyle(true, 6, undefined)).toEqual({
      fieldSizing: "content",
      minHeight: "calc(6 * 1lh + 1.5rem + 2px)",
    });
  });

  it("adds a ceiling in rows when maxRows is set", () => {
    expect(autoResizeStyle(true, 6, 30)).toMatchObject({
      maxHeight: "calc(30 * 1lh + 1.5rem + 2px)",
    });
  });
});

describe("Textarea", () => {
  it("leaves a plain textarea exactly as before", () => {
    render(<Textarea defaultValue="x" />);
    expect(box().getAttribute("style")).toBeNull();
    expect(box().className).toContain("min-h-[5.5rem]");
    expect(box().className).not.toContain("resize-none");
  });

  it("drops the fixed floor and the drag handle with autoResize", () => {
    render(<Textarea autoResize defaultValue="x" />);
    expect(box().className).not.toContain("min-h-[5.5rem]");
    expect(box().className).toContain("resize-none");
  });

  it("lets a caller style win over the sizing styles", () => {
    render(<Textarea autoResize style={{ color: "red" }} defaultValue="x" />);
    expect(box().style.color).toBe("red");
  });

  it("forwards refs", () => {
    const ref = React.createRef<HTMLTextAreaElement>();
    render(<Textarea autoResize ref={ref} />);
    expect(ref.current).toBeInstanceOf(HTMLTextAreaElement);
  });
});
