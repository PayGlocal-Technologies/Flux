"use client";

import type { RefObject } from "react";

/**
 * A row that scrolls sideways, with its scrollbar hidden and its edges faded
 * on whichever side has more to see: a tab strip or a chip row wider than its
 * container. Put these classes on the element, and render
 * {@link SCROLL_FADE_CSS} once in a `<style>` beside it (flux ships no
 * stylesheet of its own, so the rules travel with the component).
 *
 * Without the fade a cut-off item reads as the end of the row, and with the
 * scrollbar hidden nothing else says it scrolls.
 *
 * The fade is all CSS: a scroll-driven animation (`animation-timeline:
 * scroll()`) moves two registered custom properties, `--scroll-fade-start`
 * and `--scroll-fade-end`, which the mask reads. A row that fits has no
 * scroll range, so its timeline is inactive and both stay at their initial
 * 0px: no fade, with no script measuring whether it overflows. It used to be a
 * scroll listener plus a ResizeObserver on the row and every item.
 *
 * The row is always a scroll container, and a scroll container clips on both
 * axes, so `p-1 -m-1` gives a focused item's 2px outline and 2px offset room
 * inside the clip while leaving the row's layout where it was. The max width
 * grows by the same 0.5rem, or the row would stop 0.5rem short.
 *
 * `scroll-px-7` (scroll-padding-inline: 28px, the fade width) makes the
 * browser stop a focused or clicked item clear of the fade when it scrolls it
 * into view, instead of at the very edge, half hidden under the fade.
 *
 * Support: Chrome 115+ and Safari 26+. Elsewhere the `@supports` guard leaves
 * the mask off: the row still scrolls, without the fades.
 */
export const SCROLL_FADE_X_CLASSES =
  "flux-scroll-fade-x overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden " +
  "p-1 -m-1 max-w-[calc(100%+0.5rem)] scroll-px-7";

/** Fade width at each end, in px. `scroll-px-7` above matches it. */
export const SCROLL_FADE_SIZE = 28;
const SIZE = SCROLL_FADE_SIZE;

/**
 * The rules behind {@link SCROLL_FADE_X_CLASSES}. Render once per component
 * that uses the classes: `<style>{SCROLL_FADE_CSS}</style>`. Repeats are
 * harmless.
 *
 * Each end ramps over the first or last 28px of scroll rather than flipping
 * at 1px, so the fade grows in as the row moves instead of snapping.
 */
export const SCROLL_FADE_CSS = `
@property --scroll-fade-start { syntax: "<length>"; inherits: false; initial-value: 0px; }
@property --scroll-fade-end { syntax: "<length>"; inherits: false; initial-value: 0px; }
@keyframes flux-scroll-fade-start { from { --scroll-fade-start: 0px; } to { --scroll-fade-start: ${SIZE}px; } }
@keyframes flux-scroll-fade-end { from { --scroll-fade-end: ${SIZE}px; } to { --scroll-fade-end: 0px; } }
@supports (animation-timeline: scroll()) {
  .flux-scroll-fade-x {
    mask-image: linear-gradient(to right, transparent, #000 var(--scroll-fade-start), #000 calc(100% - var(--scroll-fade-end)), transparent);
    animation: flux-scroll-fade-start linear both, flux-scroll-fade-end linear both;
    animation-timeline: scroll(self inline), scroll(self inline);
    animation-range: 0px ${SIZE}px, calc(100% - ${SIZE}px) 100%;
  }
}
`;

/**
 * @deprecated The fade is CSS now (see {@link SCROLL_FADE_CSS}); this does
 * nothing and stays only so existing imports keep compiling.
 */
export function useScrollFade(
  _ref: RefObject<HTMLElement | null>,
  _size = SIZE,
): void {}
