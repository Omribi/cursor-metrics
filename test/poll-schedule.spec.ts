import { describe, expect, it } from "bun:test";
import { remainingPollWaitMs, shouldFetchOnWindowFocus } from "../src/poll-schedule";

const MINUTE = 60_000;

describe("remainingPollWaitMs", () => {
  it("waits a full interval before the first fetch timestamp exists", () => {
    expect(remainingPollWaitMs(1_000_000, 0, MINUTE)).toBe(MINUTE);
  });

  it("returns the leftover cooldown after a recent fetch", () => {
    expect(remainingPollWaitMs(50_000, 10_000, MINUTE)).toBe(20_000);
  });

  it("returns 0 once the interval has elapsed", () => {
    expect(remainingPollWaitMs(80_000, 10_000, MINUTE)).toBe(0);
  });

  it("treats a non-positive interval as ready", () => {
    expect(remainingPollWaitMs(80_000, 10_000, 0)).toBe(0);
  });
});

describe("shouldFetchOnWindowFocus", () => {
  it("does not fetch while unfocused", () => {
    expect(shouldFetchOnWindowFocus(false, 80_000, 10_000, MINUTE)).toBe(false);
  });

  it("does not fetch on focus before the first usage load", () => {
    expect(shouldFetchOnWindowFocus(true, 1_000_000, 0, MINUTE)).toBe(false);
  });

  it("fetches on focus when the interval has elapsed", () => {
    expect(shouldFetchOnWindowFocus(true, 80_000, 10_000, MINUTE)).toBe(true);
  });

  it("does not fetch on focus during the cooldown", () => {
    expect(shouldFetchOnWindowFocus(true, 50_000, 10_000, MINUTE)).toBe(false);
  });
});
