const UNITS_MS: Record<string, number> = { ms: 1, s: 1000, m: 60_000, h: 3_600_000 };

/** Parse "250ms", "5s", "10m" or "2h" into whole seconds (rounded up). */
export function parseDuration(input: string): number {
  const match = /^(\d+)(ms|s|m|h)$/.exec(input.trim());
  if (!match) throw new Error(`invalid duration: ${input}`);
  return Math.ceil((Number(match[1]) * UNITS_MS[match[2]]) / 1000);
}

/** Render a millisecond count for log messages, e.g. 1500 -> "1.5s". */
export function formatMs(ms: number): string {
  return ms < 1000 ? `${ms}ms` : `${(ms / 1000).toFixed(1)}s`;
}
