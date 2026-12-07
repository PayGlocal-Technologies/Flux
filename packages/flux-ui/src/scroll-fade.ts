"use client";

import { useEffect, type RefObject } from "react";

/**
 * A row that scrolls sideways, with its scrollbar hidden and its edges faded
 * on whichever side has more to see: a tab strip or a chip row wider than its
 * container. Put these classes and {@link useScrollFade} on the same element.
 *
 * Without the fade a cut-off item reads as the end of the row, and with the
 * scrollbar hidden nothing else says it scrolls. The mask reads two CSS
 * variables the hook keeps up to date, so the classes stay plain Tailwind
 * (flux ships no stylesheet of its own).
 *
 * Every class waits for `data-scroll-overflow="true"`, which the hook sets
 * only while the row is wider than its box. A row that fits (most rows on a
 * desktop) gets no scroll container at all: a scroll container also clips
 * vertically, which would cut off a focused tab's ring.
 */
export const SCROLL_FADE_X_CLASSES =
  "data-[scroll-overflow=true]:overflow-x-auto data-[scroll-overflow=true]:[scrollbar-width:none] data-[scroll-overflow=true]:[&::-webkit-scrollbar]:hidden " +
  "data-[scroll-overflow=true]:[mask-image:linear-gradient(to_right,transparent,#000_var(--scroll-fade-start,0px),#000_calc(100%_-_var(--scroll-fade-end,0px)),transparent)]";

/**
 * Keeps `data-scroll-overflow` on `ref`'s element ("true" while its content
 * is wider than it), and `--scroll-fade-start` / `--scroll-fade-end` at `size`
 * px while there is more to scroll that way, else 0px. Written straight to the
 * element from scroll and resize callbacks, so scrolling never re-renders the
 * component. `scrollWidth` reports the content's width whether or not the
 * element scrolls yet, which is what lets the overflow be detected first.
 */
export function useScrollFade(
  ref: RefObject<HTMLElement | null>,
  size = 28,
): void {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => {
      el.dataset.scrollOverflow = String(el.scrollWidth - el.clientWidth > 1);
      const rest = el.scrollWidth - el.clientWidth - el.scrollLeft;
      el.style.setProperty(
        "--scroll-fade-start",
        el.scrollLeft > 1 ? `${size}px` : "0px",
      );
      el.style.setProperty("--scroll-fade-end", rest > 1 ? `${size}px` : "0px");
    };
    update();
    el.addEventListener("scroll", update, { passive: true });
    // The row and each item: a label that grows after the first paint (a
    // count arriving beside a tab's name) can make a row that fitted overflow.
    const observer = new ResizeObserver(update);
    observer.observe(el);
    for (const child of Array.from(el.children)) observer.observe(child);
    return () => {
      el.removeEventListener("scroll", update);
      observer.disconnect();
    };
  }, [ref, size]);
}
