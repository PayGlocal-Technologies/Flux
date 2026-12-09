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
    // Saved columns first, then the ones the save does not know, in declared order.
    await waitFor(() =>
      expect(result.current.order).toEqual([
        "email",
        "amount",
        "status",
        "name",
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
    localStorage.setItem("old-cols", JSON.stringify({ order: ["status"] }));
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
