import { describe, expect, it } from "vitest";
import { SCROLL_FADE_CSS, SCROLL_FADE_X_CLASSES, useScrollFade } from "../scroll-fade";

/**
 * The fade is a scroll-driven CSS animation now, which jsdom cannot run. The
 * Playwright check covers what it looks like; these pin the contract the CSS
 * depends on.
 */
describe("scroll fade", () => {
  it("is always a horizontal scroller with a hidden scrollbar", () => {
    expect(SCROLL_FADE_X_CLASSES).toContain("flux-scroll-fade-x");
    expect(SCROLL_FADE_X_CLASSES).toContain("overflow-x-auto");
    expect(SCROLL_FADE_X_CLASSES).toContain("[scrollbar-width:none]");
    // Room for a focus outline inside the clip, cancelled by the margin.
    expect(SCROLL_FADE_X_CLASSES).toContain("p-1 -m-1");
  });

  it("fades nothing until a scroll timeline drives it", () => {
    // A row that fits has an inactive timeline, so both edges sit at the
    // registered initial value.
    expect(SCROLL_FADE_CSS).toMatch(/@property --scroll-fade-start \{[^}]*initial-value: 0px/);
    expect(SCROLL_FADE_CSS).toMatch(/@property --scroll-fade-end \{[^}]*initial-value: 0px/);
  });

  it("applies the mask only where scroll timelines exist", () => {
    // Unguarded, a browser without animation-timeline would run the animation
    // as a 0s time animation and freeze it at its end: a permanent left fade.
    const guarded = SCROLL_FADE_CSS.slice(SCROLL_FADE_CSS.indexOf("@supports (animation-timeline: scroll())"));
    expect(guarded).toContain("mask-image");
    expect(guarded).toContain("animation-timeline: scroll(self inline), scroll(self inline)");
    expect(SCROLL_FADE_CSS.indexOf("mask-image")).toBeGreaterThan(
      SCROLL_FADE_CSS.indexOf("@supports (animation-timeline: scroll())")
    );
  });

  it("keeps the deprecated hook as a no-op", () => {
    expect(useScrollFade({ current: null })).toBeUndefined();
  });
});
