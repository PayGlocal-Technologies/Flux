import { describe, expect, it, vi } from "vitest";
import { act, renderHook, waitFor } from "@testing-library/react";
import {
  useColumnPreferences,
  type ColumnPreferenceStorage,
} from "../column-manager";

/**
 * `storage` lets an app hand in its own store instead of `window.localStorage`,
 * and `defaultHidden` starts some columns off (and brings them back on reset).
 */

const ORDER = ["amount", "status", "email", "name"];

function memoryStorage(initial: Record<string, string> = {}) {
  const data = new Map(Object.entries(initial));
  const storage: ColumnPreferenceStorage = {
    getItem: vi.fn((key: string) => data.get(key) ?? null),
    setItem: vi.fn((key: string, value: string) => void data.set(key, value)),
    removeItem: vi.fn((key: string) => void data.delete(key)),
  };
  return { storage, data };
}

describe("useColumnPreferences storage and defaultHidden", () => {
  it("starts with defaultHidden hidden", () => {
    const { result } = renderHook(() =>
      useColumnPreferences(ORDER, { defaultHidden: ["name"] }),
    );
    expect(result.current.hidden).toEqual(["name"]);
    expect(result.current.order).toEqual(ORDER);
  });

  it("reads and writes through the given storage, not localStorage", async () => {
    const { storage, data } = memoryStorage({
      cols: JSON.stringify({
        order: ["status", "amount", "email", "name"],
        hidden: ["email"],
      }),
    });
    const local = vi.spyOn(Storage.prototype, "setItem");

    const { result } = renderHook(() =>
      useColumnPreferences(ORDER, {
        storageKey: "cols",
        storage,
        defaultHidden: ["name"],
      }),
    );
    await waitFor(() => expect(result.current.hidden).toEqual(["email"]));
    expect(result.current.order).toEqual(["status", "amount", "email", "name"]);

    act(() => result.current.setHidden([]));
    expect(JSON.parse(data.get("cols")!)).toEqual({
      order: ["status", "amount", "email", "name"],
      hidden: [],
    });
    expect(local).not.toHaveBeenCalled();
    local.mockRestore();
  });

  it("keeps defaultHidden for a save that holds only an order", async () => {
    const { storage } = memoryStorage({
      cols: JSON.stringify({ order: ["email", "amount"] }),
    });
    const { result } = renderHook(() =>
      useColumnPreferences(ORDER, {
        storageKey: "cols",
        storage,
        defaultHidden: ["name"],
      }),
    );
    // The saved columns keep their order; each one the save does not know
    // goes straight after its declared predecessor ("name" after "email",
    // "status" after "amount").
    await waitFor(() =>
      expect(result.current.order).toEqual([
        "email",
        "name",
        "amount",
        "status",
      ]),
    );
    expect(result.current.hidden).toEqual(["name"]);
  });

  it("reset restores defaultHidden and removes the saved entry", async () => {
    const { storage, data } = memoryStorage({
      cols: JSON.stringify({ order: ORDER, hidden: ["email"] }),
    });
    const { result } = renderHook(() =>
      useColumnPreferences(ORDER, {
        storageKey: "cols",
        storage,
        defaultHidden: ["name"],
      }),
    );
    await waitFor(() => expect(result.current.hidden).toEqual(["email"]));

    act(() => result.current.reset());
    expect(result.current.hidden).toEqual(["name"]);
    expect(result.current.order).toEqual(ORDER);
    expect(data.has("cols")).toBe(false);
  });

  it("falls back to the defaults when the saved value is corrupt", () => {
    const { storage } = memoryStorage({ cols: "{not json" });
    const { result } = renderHook(() =>
      useColumnPreferences(ORDER, {
        storageKey: "cols",
        storage,
        defaultHidden: ["name"],
      }),
    );
    expect(result.current.hidden).toEqual(["name"]);
    expect(result.current.order).toEqual(ORDER);
  });
});

/**
 * Layouts saved by 0.3.30 and earlier already sit in users' browsers under
 * callers' `storageKey`s. With neither new option passed, they must load and
 * save exactly as before.
 */
describe("useColumnPreferences with no new options (existing callers)", () => {
  it("loads a layout an earlier version saved in localStorage", async () => {
    localStorage.setItem(
      "old-cols",
      JSON.stringify({ order: ["name", "amount"], hidden: ["email", "gone"] }),
    );
    const { result } = renderHook(() =>
      useColumnPreferences(ORDER, { storageKey: "old-cols" }),
    );
    // A removed column ("gone") is dropped; unknown-to-the-save columns follow.
    await waitFor(() =>
      expect(result.current.order).toEqual([
        "name",
        "amount",
        "status",
        "email",
      ]),
    );
    expect(result.current.hidden).toEqual(["email"]);
    localStorage.removeItem("old-cols");
  });

  it("treats a save with no hidden list as nothing hidden, as before", async () => {
    localStorage.setItem(
      "old-cols",
      JSON.stringify({ order: ["status", "amount"] }),
    );
    const { result } = renderHook(() =>
      useColumnPreferences(ORDER, { storageKey: "old-cols" }),
    );
    await waitFor(() => expect(result.current.order[0]).toBe("status"));
    expect(result.current.hidden).toEqual([]);
    localStorage.removeItem("old-cols");
  });

  it("writes the same {order, hidden} shape to localStorage and removes it on reset", () => {
    const { result } = renderHook(() =>
      useColumnPreferences(ORDER, { storageKey: "old-cols" }),
    );
    act(() => result.current.setHidden(["email"]));
    expect(JSON.parse(localStorage.getItem("old-cols")!)).toEqual({
      order: ORDER,
      hidden: ["email"],
    });
    act(() => result.current.reset());
    expect(localStorage.getItem("old-cols")).toBeNull();
    expect(result.current.hidden).toEqual([]);
  });

  it("does nothing with storage when no storageKey is given", () => {
    const set = vi.spyOn(Storage.prototype, "setItem");
    const { result } = renderHook(() => useColumnPreferences(ORDER));
    act(() => result.current.setHidden(["email"]));
    expect(result.current.hidden).toEqual(["email"]);
    expect(set).not.toHaveBeenCalled();
    set.mockRestore();
  });
});

/**
 * Grids whose columns come from the response (or differ by tab) pass a
 * different list between renders. Nothing saved about a column may be lost
 * while it is absent, and a column the save never saw takes its default.
 */
describe("useColumnPreferences with a column list that changes", () => {
  it("keeps a hidden column hidden after it disappears and comes back", () => {
    const { storage, data } = memoryStorage();
    const { result, rerender } = renderHook(
      ({ cols }) => useColumnPreferences(cols, { storageKey: "cols", storage }),
      { initialProps: { cols: ORDER } },
    );
    act(() => result.current.setHidden(["email"]));

    // A response without "email": it is out of the picker, but still saved.
    rerender({ cols: ["amount", "status", "name"] });
    expect(result.current.hidden).toEqual([]);
    act(() => result.current.setHidden(["name"]));
    expect(JSON.parse(data.get("cols")!).hidden).toEqual(["name", "email"]);

    // "email" is back, and still hidden.
    rerender({ cols: ORDER });
    expect(result.current.hidden).toEqual(["name", "email"]);
  });

  it("hides a default-hidden column the save never saw", async () => {
    const { storage } = memoryStorage({
      cols: JSON.stringify({ order: ["amount", "status"], hidden: [] }),
    });
    const { result } = renderHook(() =>
      useColumnPreferences(ORDER, {
        storageKey: "cols",
        storage,
        defaultHidden: ["name"],
      }),
    );
    await waitFor(() =>
      expect(result.current.order).toEqual([
        "amount",
        "status",
        "email",
        "name",
      ]),
    );
    // "email" is new and shown; "name" is new and hidden by default.
    expect(result.current.hidden).toEqual(["name"]);
  });

  it("treats a hidden list saved without an order as complete", async () => {
    // Apps that kept order and visibility apart saved `order: null` until a
    // drag; an emptied hidden list there means "show the default-hidden one".
    const { storage } = memoryStorage({
      cols: JSON.stringify({ order: null, hidden: [] }),
    });
    const { result } = renderHook(() =>
      useColumnPreferences(ORDER, {
        storageKey: "cols",
        storage,
        defaultHidden: ["name"],
      }),
    );
    await waitFor(() => expect(result.current.order).toEqual(ORDER));
    expect(result.current.hidden).toEqual([]);
  });

  it("respects a default-hidden column the user chose to show", async () => {
    const { storage } = memoryStorage({
      cols: JSON.stringify({ order: ORDER, hidden: [] }),
    });
    const { result } = renderHook(() =>
      useColumnPreferences(ORDER, {
        storageKey: "cols",
        storage,
        defaultHidden: ["name"],
      }),
    );
    await waitFor(() => expect(result.current.hidden).toEqual([]));
  });

  it("starts from the defaults when the storage key changes to an empty one", async () => {
    const { storage } = memoryStorage({
      a: JSON.stringify({ order: ORDER, hidden: ["email"] }),
    });
    const { result, rerender } = renderHook(
      ({ k }) => useColumnPreferences(ORDER, { storageKey: k, storage }),
      { initialProps: { k: "a" } },
    );
    await waitFor(() => expect(result.current.hidden).toEqual(["email"]));
    rerender({ k: "b" });
    await waitFor(() => expect(result.current.hidden).toEqual([]));
  });

  it("follows a changing list with no storage at all", () => {
    const { result, rerender } = renderHook(
      ({ cols }) => useColumnPreferences(cols),
      { initialProps: { cols: ["amount", "status"] } },
    );
    act(() => result.current.setOrder(["status", "amount"]));
    rerender({ cols: ["amount", "status", "email"] });
    // "email" slots in after "status", its declared predecessor.
    expect(result.current.order).toEqual(["status", "email", "amount"]);
  });

  it("puts a column the saved order lacks in its declared place, not at the end", async () => {
    // A view that adds a column (an Order Id view, say) for someone who saved
    // an order before: it lands after its declared predecessor ("email"
    // after "status"), not at the end.
    const { storage } = memoryStorage({
      cols: JSON.stringify({ order: ["status", "amount", "name"], hidden: [] }),
    });
    const { result } = renderHook(() =>
      useColumnPreferences(ORDER, { storageKey: "cols", storage }),
    );
    await waitFor(() =>
      expect(result.current.order).toEqual([
        "status",
        "email",
        "amount",
        "name",
      ]),
    );
    const withFirst = memoryStorage({
      cols: JSON.stringify({ order: ["email", "name"], hidden: [] }),
    });
    const { result: r2 } = renderHook(() =>
      useColumnPreferences(ORDER, {
        storageKey: "cols",
        storage: withFirst.storage,
      }),
    );
    // "amount" has no declared predecessor, so it leads; "status" follows it.
    await waitFor(() =>
      expect(r2.current.order).toEqual(["amount", "status", "email", "name"]),
    );
  });

  it("never draws the previous key's arrangement after a key switch", () => {
    const { storage } = memoryStorage({
      a: JSON.stringify({ order: ORDER, hidden: ["email"] }),
    });
    const seen: string[][] = [];
    const { rerender } = renderHook(
      ({ k }) => {
        const prefs = useColumnPreferences(ORDER, { storageKey: k, storage });
        seen.push(prefs.hidden);
        return prefs;
      },
      { initialProps: { k: "a" } },
    );
    seen.length = 0;
    rerender({ k: "b" });
    // Every render under "b" (nothing saved there) shows the defaults.
    expect(seen.every((h) => h.length === 0)).toBe(true);
  });

  it("keeps the same arrays between renders while nothing changes", () => {
    const { result, rerender } = renderHook(() =>
      useColumnPreferences(["amount", "status"]),
    );
    const first = result.current.order;
    rerender();
    expect(result.current.order).toBe(first);
  });
});
