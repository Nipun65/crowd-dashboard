export type Gender = 'male' | 'female' | 'unknown';

export interface DateRange { from: number; to: number }
export interface OccupancyPoint { time: number; count: number }
export interface DemographicPoint { time: number; male: number; female: number }

export interface Entry {
  id: string;
  name: string;
  gender: Gender;
  entryTime: number | null;
  exitTime: number | null;
  dwellMinutes: number | null;
}

export interface EntriesPage { rows: Entry[]; page: number; totalPages: number; total: number }

export interface CrowdAlert {
  id: string;
  person: string;
  action: 'entry' | 'exit';
  zone: string;
  site: string;
  severity: 'low' | 'medium' | 'high';
  time: number;
}

export interface Summary {
  footfall: number;
  footfallPrevious: number;
  dwellMinutes: number;
  dwellPrevious: number;
}
