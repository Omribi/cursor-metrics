export function remainingPollWaitMs(
  nowMs: number,
  lastFetchTimeMs: number,
  intervalMs: number,
): number {
  if (intervalMs <= 0) return 0;
  if (lastFetchTimeMs <= 0) return intervalMs;
  return Math.max(0, intervalMs - (nowMs - lastFetchTimeMs));
}

export function shouldFetchOnWindowFocus(
  focused: boolean,
  nowMs: number,
  lastFetchTimeMs: number,
  intervalMs: number,
): boolean {
  if (!focused) return false;
  if (lastFetchTimeMs <= 0) return false;
  return remainingPollWaitMs(nowMs, lastFetchTimeMs, intervalMs) === 0;
}
