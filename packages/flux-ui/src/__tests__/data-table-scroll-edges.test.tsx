import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act, fireEvent, render } from "@testing-library/react";
import { DataTable, type Column } from "../data-table";

/**
 * The scroller's `data-scrolled-start` / `data-scrolled-end` drive the edge
 * shadows, the frozen column's shadow and the pinned row action's fade, in
 * every table of both apps. They were recomputed only on scroll, on a window
 * `resize`, and when the column or row count changed, so a container resize
 * (a sidebar collapsing) or wider content at the same row count (the next
 * page of a cursor-paged list) left them stale until the user scrolled. They
 * are written to the DOM directly now, so no scroll re-renders the table.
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

  it("never re-renders the table for scrolling, even when an edge flips", () => {
    layout.scrollWidth = 900;
    const { scroller } = setup();
    const before = cellRenders;

    // The start edge flips on, twenty scroll events and observer reports
    // follow, then the end edge flips off. The attributes are written to the
    // DOM directly, so none of it renders a row.
    for (let x = 50; x <= 400; x += 10) {
      layout.scrollLeft = x;
      fireEvent.scroll(scroller);
      reportResize();
    }

    expect(cellRenders).toBe(before);
    expect(scroller.dataset.scrolledStart).toBe("true");
    expect(scroller.dataset.scrolledEnd).toBe("false");
  });

  it("writes the visible height for the edge-shadow strip, without a re-render", () => {
    layout.scrollWidth = 900;
    const { scroller } = setup();
    const before = cellRenders;

    layout.clientHeight = 420;
    reportResize();

    expect(scroller.style.getPropertyValue("--table-visible-height")).toBe("420px");
    expect(cellRenders).toBe(before);
    expect(scroller.dataset.scrolledEnd).toBe("true");
  });

  it("keeps the attributes through a re-render of the table", () => {
    layout.scrollWidth = 900;
    const { scroller, rerender } = setup();
    expect(scroller.dataset.scrolledEnd).toBe("true");

    // A parent re-render with new data of the same length: React must not
    // put its initial "false" back over the value syncEdges wrote.
    rerender(
      <DataTable
        columns={COLUMNS}
        data={rows(3).map((r) => ({ ...r, name: `${r.name}!` }))}
        rowKey={(r) => r.id}
      />
    );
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
