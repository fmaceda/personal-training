import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import debounce from "./debounce.js";

describe("debounce", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("does not call fn immediately (trailing-edge)", () => {
    const fn = vi.fn();
    const debounced = debounce(fn, 200);

    debounced("a");

    expect(fn).not.toHaveBeenCalled();
  });

  it("calls fn once after delayMs for a single call", () => {
    const fn = vi.fn();
    const debounced = debounce(fn, 200);

    debounced("a");
    vi.advanceTimersByTime(200);

    expect(fn).toHaveBeenCalledTimes(1);
    expect(fn).toHaveBeenCalledWith("a");
  });

  it("only fires with the last call's args on a burst (last-call-wins)", () => {
    const fn = vi.fn();
    const debounced = debounce(fn, 200);

    debounced("call1");
    vi.advanceTimersByTime(50);
    debounced("call2");
    vi.advanceTimersByTime(200);

    expect(fn).toHaveBeenCalledTimes(1);
    expect(fn).toHaveBeenCalledWith("call2");
  });

  it("resets the delay from the last call, not the first (burst-timing)", () => {
    const fn = vi.fn();
    const debounced = debounce(fn, 200);

    debounced("call1");
    vi.advanceTimersByTime(50);
    debounced("call2"); // resets the clock; call1 never fires

    // 200ms after call1, but only 150ms after call2 -- should NOT have fired yet
    vi.advanceTimersByTime(150);
    expect(fn).not.toHaveBeenCalled();

    // now 200ms after call2 -- should fire
    vi.advanceTimersByTime(50);
    expect(fn).toHaveBeenCalledTimes(1);
    expect(fn).toHaveBeenCalledWith("call2");
  });
});
