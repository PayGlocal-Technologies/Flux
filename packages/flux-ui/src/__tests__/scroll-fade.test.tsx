import { beforeAll, describe, expect, it } from "vitest";
import { useRef } from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { useScrollFade } from "../scroll-fade";

// jsdom has no layout and no ResizeObserver: the row's sizes are set by hand
// and the observer only needs to exist.
beforeAll(() => {
  if (!(globalThis as any).ResizeObserver) {
    (globalThis as any).ResizeObserver = class {
      observe() {}
      unobserve() {}
      disconnect() {}
    };
  }
});

function Row({ scrollWidth, clientWidth }: { scrollWidth: number; clientWidth: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useScrollFade(ref);
  return (
    <div
      data-testid="row"
      ref={(el) => {
        ref.current = el;
        if (el) {
          Object.defineProperty(el, "scrollWidth", { configurable: true, value: scrollWidth });
          Object.defineProperty(el, "clientWidth", { configurable: true, value: clientWidth });
        }
      }}
    />
  );
}

const fade = (el: HTMLElement) => [
  el.style.getPropertyValue("--scroll-fade-start"),
  el.style.getPropertyValue("--scroll-fade-end"),
];

describe("useScrollFade", () => {
  it("fades nothing when the row fits", () => {
    render(<Row scrollWidth={200} clientWidth={200} />);
    const row = screen.getByTestId("row");
    expect(fade(row)).toEqual(["0px", "0px"]);
    // No scroll container either: the classes wait for this attribute.
    expect(row.dataset.scrollOverflow).toBe("false");
  });

  it("fades the side that still has more to see as the row scrolls", () => {
    render(<Row scrollWidth={600} clientWidth={200} />);
    const row = screen.getByTestId("row");
    expect(row.dataset.scrollOverflow).toBe("true");
    // At the start: only the end fades.
    expect(fade(row)).toEqual(["0px", "28px"]);

    // Mid-scroll: both edges have more.
    row.scrollLeft = 200;
    fireEvent.scroll(row);
    expect(fade(row)).toEqual(["28px", "28px"]);

    // At the end: only the start fades.
    row.scrollLeft = 400;
    fireEvent.scroll(row);
    expect(fade(row)).toEqual(["28px", "0px"]);
  });
});
