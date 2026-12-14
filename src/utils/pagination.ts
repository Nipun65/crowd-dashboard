/** 1 2 3 … 9 style list; null marks a gap. */
export function pageItems(page: number, total: number): (number | null)[] {
  const start = Math.max(1, Math.min(page - 1, total - 2));
  const wanted = [...new Set([1, start, start + 1, start + 2, total])]
    .filter((n) => n >= 1 && n <= total)
    .sort((a, b) => a - b);
  return wanted.flatMap((n, i) => (i && n - wanted[i - 1] > 1 ? [null, n] : [n]));
}
