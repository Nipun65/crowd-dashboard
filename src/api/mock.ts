import type { DateRange, DemographicPoint, EntriesPage, Entry, OccupancyPoint } from '../types';

const HOUR = 3_600_000;
const NAMES = ['Alice Johnson', 'Brian Smith', 'Catherine Lee', 'David Brown', 'Eva White', 'Frank Green',
  'Grace Taylor', 'Henry Wilson', 'Isabella Martinez', 'Jack Thompson', 'Katherine Anderson'];

const hours = ({ from, to }: DateRange) => {
  const start = to - from > 9 * HOUR ? from + 8 * HOUR : from;
  return Array.from({ length: Math.max(2, Math.floor((Math.min(to, from + 18 * HOUR) - start) / (HOUR / 2)) + 1) },
    (_, i) => start + (i * HOUR) / 2);
};
const wave = (t: number, base: number, amp: number) =>
  Math.round(base + amp * ((t % 86_400_000) / 86_400_000) + 5 * Math.sin(t / (HOUR / 2.3)));

export const mockFootfall = (r: DateRange) => hours(r).reduce((s, t) => s + wave(t, 110, 30), 0);
export const mockDwell = (r: DateRange) => 8.5 + (new Date(r.from).getDate() % 3) * 0.4;
export const mockOccupancy = (r: DateRange): OccupancyPoint[] =>
  hours(r).map((time) => ({ time, count: wave(time, 130, 70) }));
export const mockDemographics = (r: DateRange): DemographicPoint[] =>
  hours(r).map((time) => ({ time, male: wave(time, 160, 65), female: wave(time, 120, 45) }));

export function mockEntries(r: DateRange, page: number, size: number): EntriesPage {
  const total = 87;
  const rows: Entry[] = Array.from({ length: Math.min(size, total - (page - 1) * size) }, (_, i) => {
    const n = (page - 1) * size + i;
    const entryTime = r.to - (n + 1) * 7 * 60_000;
    const stay = 12 + ((n * 13) % 70);
    const exitTime = entryTime + stay * 60_000;
    const inside = exitTime > r.to;
    return {
      id: `m${n}`,
      name: NAMES[n % NAMES.length],
      gender: n % 2 ? 'male' : 'female',
      entryTime,
      exitTime: inside ? null : exitTime,
      dwellMinutes: inside ? null : stay,
    };
  });
  return { rows, page, total, totalPages: Math.ceil(total / size) };
}
