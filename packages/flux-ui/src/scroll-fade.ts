"use client";

import { useEffect, type RefObject } from "react";

/**
 * A row that scrolls sideways, with its scrollbar hidden and its edges faded
 * on whichever side has more to see: a tab strip or a chip row wider than its
 * container. Put these classes and {@link useScrollFade} on the same element.
 *
 * Without the fade a cut-off item reads as the end of the row, and with the
 * scrollbar hidden nothing else says it scrolls. The mask reads two CSS
 * variables the hook keeps up to date, so a row that fits never fades and the
 * classes stay plain Tailwind (flux ships no stylesheet of its own).
 */
export const SCROLL_FADE_X_CLASSES =
  "overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden " +
  "[mask-image:linear-gradient(to_right,transparent,#000_var(--scroll-fade-start,0px),#000_calc(100%_-_var(--scroll-fade-end,0px)),transparent)]";

/**
 * Keeps `--scroll-fade-start` and `--scroll-fade-end` on `ref`'s element at
 * `size` px while there is more to scroll that way, else 0px. Written straight
 * to the element's style from scroll and resize callbacks, so scrolling never
 * re-renders the component.
 */
export function useScrollFade(
  ref: RefObject<HTMLElement | null>,
  size = 28,
): void {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => {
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
