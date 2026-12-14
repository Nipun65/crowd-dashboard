import type { DateRange } from '../types';

const DAY = 86_400_000;

export const startOfDay = (ms: number) => new Date(ms).setHours(0, 0, 0, 0);

/** The chosen day (up to now if today) and the same window the day before. */
export function dayRanges(day: number): { current: DateRange; previous: DateRange } {
  const to = Math.min(day + DAY, Date.now());
  return { current: { from: day, to }, previous: { from: day - DAY, to: to - DAY } };
}

export const toInputValue = (ms: number) => {
  const d = new Date(ms);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};
export const fromInputValue = (v: string) => new Date(`${v}T00:00:00`).getTime();

const pad = (n: number) => String(n).padStart(2, '0');

export const formatTime = (ms: number | null) =>
  ms === null ? '--' : new Date(ms).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });

/** 00:20 (hh:mm), as in the entries table. */
export const formatClock = (minutes: number | null) => {
  if (minutes === null) return '--';
  const m = Math.round(minutes);
  return `${pad(Math.floor(m / 60))}:${pad(m % 60)}`;
};

/** 08min 30sec, as in the dwell card. */
export const formatDwell = (minutes: number) => {
  const seconds = Math.round(minutes * 60);
  return `${pad(Math.floor(seconds / 60))}min ${pad(seconds % 60)}sec`;
};
