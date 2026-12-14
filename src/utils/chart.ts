const HOUR = 3_600_000;

/** Hourly time axis covering 08:00–18:00, widened if the data falls outside it. */
export function timeAxis(day: number, data: { time: number }[] = []) {
  const from = Math.min(day + 8 * HOUR, ...data.map((d) => d.time));
  const to = Math.max(day + 18 * HOUR, ...data.map((d) => d.time));
  const step = Math.ceil((to - from) / HOUR / 12) * HOUR;
  const ticks = Array.from({ length: Math.floor((to - from) / step) + 1 }, (_, i) => from + i * step);
  return {
    dataKey: 'time', type: 'number' as const, domain: [from, to], ticks,
    tickFormatter: (t: number) => new Date(t).toLocaleTimeString('en-GB', { hour: 'numeric', minute: '2-digit' }),
    tickLine: false, axisLine: { stroke: 'var(--border)' },
    label: { value: 'Time', position: 'insideBottom' as const, offset: -12 },
  };
}

export const yTitle = { value: 'Count', angle: -90, position: 'insideLeft' as const, offset: 12 };
