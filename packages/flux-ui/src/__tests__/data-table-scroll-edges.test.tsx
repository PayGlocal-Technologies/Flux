import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act, fireEvent, render } from "@testing-library/react";
import { DataTable, type Column } from "../data-table";

/**
 * The scroller's `data-scrolled-start` / `data-scrolled-end` drive the edge
 * shadows, the frozen column's shadow and the pinned row action's fade, in
 * every table of both apps. They were recomputed only on scroll, on a window
 * `resize`, and when the column or row count changed, so a container resize
 * (a sidebar collapsing) or wider content at the same row count (the next
 * page of a cursor-paged list) left them stale until the user scrolled. And
 * every scroll event stored a fresh object, re-rendering the whole table.
 *
 * jsdom does no layout, so the scroller's sizes are stubbed and the
 * ResizeObserver is a fake whose callback the test fires by hand, the way the
 * browser would after a resize.
 */

class FakeResizeObserver {
  static instances: FakeResizeObserver[] = [];
  observed: Element[] = [];
  disconnected = false;
  constructor(public callback: ResizeObserverCallback) {
    FakeResizeObserver.instances.push(this);
  }
  observe(el: Element) {
    this.observed.push(el);
  }
  unobserve() {}
  disconnect() {
    this.disconnected = true;
    this.observed = [];
  }
  /** What the browser does after a resize it saw. */
  fire() {
    this.callback([], this as unknown as ResizeObserver);
  }
}

/** The live observer: the latest one not disconnected. */
const liveObserver = () =>
  [...FakeResizeObserver.instances].reverse().find((o) => !o.disconnected)!;

/**
 * A resize the browser reports: through the observer when the table has one,
 * else as a window `resize` (all the pre-observer table listened to). Keeps
 * each test failing on the behaviour, not on a missing observer, when run
 * against the old implementation.
 */
function reportResize() {
  const observer = liveObserver();
  act(() => {
    if (observer) observer.fire();
    else window.dispatchEvent(new Event("resize"));
  });
}

/** Mutable layout the stubbed scroller reports. */
const layout = { scrollWidth: 500, clientWidth: 500, scrollLeft: 0, clientHeight: 300 };

function stubScroller(el: HTMLElement) {
  for (const key of ["scrollWidth", "clientWidth", "clientHeight"] as const) {
    Object.defineProperty(el, key, { configurable: true, get: () => layout[key] });
  }
  Object.defineProperty(el, "scrollLeft", {
    configurable: true,
    get: () => layout.scrollLeft,
    set: (v: number) => {
      layout.scrollLeft = v;
    },
  });
}

interface Row {
  id: string;
  name: string;
}

const rows = (n: number): Row[] =>
  Array.from({ length: n }, (_, i) => ({ id: String(i), name: `Row ${i}` }));

/** Counts cell renders, so a re-render of the table is visible to the test. */
let cellRenders = 0;
const COLUMNS: Column<Row>[] = [
  {
    key: "name",
    header: "Name",
    render: (r) => {
      cellRenders += 1;
      return r.name;
    },
  },
];

const scrollerOf = (container: HTMLElement) =>
  container.querySelector<HTMLElement>("[data-scrolled-start]")!;

/** Renders, stubs the scroller's layout, then fires the observer once. */
function setup(data: Row[] = rows(3)) {
  const utils = render(<DataTable columns={COLUMNS} data={data} rowKey={(r) => r.id} />);
  const scroller = scrollerOf(utils.container);
  stubScroller(scroller);
  reportResize();
  return { ...utils, scroller };
}

beforeEach(() => {
  FakeResizeObserver.instances = [];
  Object.assign(layout, { scrollWidth: 500, clientWidth: 500, scrollLeft: 0, clientHeight: 300 });
  cellRenders = 0;
  vi.stubGlobal("ResizeObserver", FakeResizeObserver);
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("DataTable scroll edges", () => {
  it("observes the scroller and its table", () => {
    const { scroller } = setup();
    const observed = liveObserver().observed;
    expect(observed).toContain(scroller);
    expect(observed).toContain(scroller.querySelector("table"));
  });

  it("marks the end edge when the content grows wider, without a window resize", () => {
    const { scroller } = setup();
    expect(scroller.dataset.scrolledEnd).toBe("false");

    // Wider values on the next page: same row count, so no effect re-runs.
    layout.scrollWidth = 900;
    reportResize();

    expect(scroller.dataset.scrolledEnd).toBe("true");
    expect(scroller.dataset.scrolledStart).toBe("false");
  });

  it("clears the edges when the container grows wide enough to fit the table", () => {
    layout.scrollWidth = 900;
    const { scroller } = setup();
    expect(scroller.dataset.scrolledEnd).toBe("true");

    // A sidebar collapsing: the container widens, the window does not.
    layout.clientWidth = 900;
    reportResize();

    expect(scroller.dataset.scrolledEnd).toBe("false");
    expect(scroller.dataset.scrolledStart).toBe("false");
  });

  it("tracks both edges through a scroll", () => {
    layout.scrollWidth = 900;
    const { scroller } = setup();

    layout.scrollLeft = 200;
    fireEvent.scroll(scroller);
    expect(scroller.dataset.scrolledStart).toBe("true");
    expect(scroller.dataset.scrolledEnd).toBe("true");

    layout.scrollLeft = 400; // max = 900 - 500
    fireEvent.scroll(scroller);
    expect(scroller.dataset.scrolledStart).toBe("true");
    expect(scroller.dataset.scrolledEnd).toBe("false");
  });

  it("does not re-render the table for scroll events that move no edge", () => {
    layout.scrollWidth = 900;
    const { scroller } = setup();
    layout.scrollLeft = 50;
    fireEvent.scroll(scroller); // start flips on: one re-render is expected
    const before = cellRenders;

    // Twenty more scroll events inside the range, and twenty observer reports
    // of an unchanged size: no edge moves.
    for (let x = 60; x < 260; x += 10) {
      layout.scrollLeft = x;
      fireEvent.scroll(scroller);
      reportResize();
    }

    // At most one render of the rows over all forty events. React may render
    // a component once more after a state change before its same-state
    // bail-out applies (documented useState behaviour); anything per event
    // would be twenty or more renders of the three rows.
    expect(cellRenders - before).toBeLessThanOrEqual(rows(3).length);
    expect(scroller.dataset.scrolledStart).toBe("true");
    expect(scroller.dataset.scrolledEnd).toBe("true");
  });

  it("re-renders when the visible height changes, for the edge-shadow strip", () => {
    layout.scrollWidth = 900;
    const { scroller } = setup();
    const before = cellRenders;

    layout.clientHeight = 420;
    reportResize();

    expect(cellRenders).toBeGreaterThan(before);
    expect(scroller.dataset.scrolledEnd).toBe("true");
  });

  it("observes the new table after the list empties and fills again", () => {
    const { rerender, container } = setup(rows(3));

    rerender(<DataTable columns={COLUMNS} data={[]} rowKey={(r) => r.id} />);
    rerender(<DataTable columns={COLUMNS} data={rows(2)} rowKey={(r) => r.id} />);
    stubScroller(scrollerOf(container));

    const table = container.querySelector("table");
    expect(table).toBeTruthy();
    expect(liveObserver().observed).toContain(table);
  });

  it("disconnects its observer on unmount", () => {
    const { unmount } = setup();
    const observer = liveObserver();
    unmount();
    expect(observer.disconnected).toBe(true);
  });

  it("falls back to the window resize event where ResizeObserver does not exist", () => {
    vi.stubGlobal("ResizeObserver", undefined);
    const { container } = render(
      <DataTable columns={COLUMNS} data={rows(3)} rowKey={(r) => r.id} />
    );
    const scroller = scrollerOf(container);
    stubScroller(scroller);

    layout.scrollWidth = 900;
    act(() => {
      window.dispatchEvent(new Event("resize"));
    });

    expect(scroller.dataset.scrolledEnd).toBe("true");
  });
});
