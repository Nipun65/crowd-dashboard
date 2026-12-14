/* The ONLY place that knows the backend's response shapes. The field names below
   are guesses: adjust them to match Swagger. Unknown shapes throw, so a wrong
   guess shows an error on screen instead of a silent zero. */
import type { CrowdAlert, DemographicPoint, EntriesPage, Entry, Gender, OccupancyPoint } from '../types';

type Raw = Record<string, any>;

const pick = (o: Raw, keys: string[]) => keys.map((k) => o?.[k]).find((v) => v !== undefined && v !== null);

function num(o: Raw, keys: string[]): number {
  const v = Number(pick(o, keys));
  if (!Number.isFinite(v)) throw new Error(`Unexpected API response: expected one of ${keys.join(', ')}`);
  return v;
}

function list(raw: any, keys: string[]): Raw[] {
  const v = Array.isArray(raw) ? raw : pick(raw, keys);
  if (!Array.isArray(v)) throw new Error(`Unexpected API response: expected a list in ${keys.join(', ')}`);
  return v;
}

const time = (v: unknown): number | null => {
  if (v === undefined || v === null || v === '') return null;
  const ms = typeof v === 'number' ? v : Date.parse(String(v));
  return Number.isFinite(ms) ? ms : null;
};

export const mapToken = (raw: Raw): string => {
  const token = pick(raw, ['token', 'accessToken', 'access_token']) ?? raw?.data?.token;
  if (!token) throw new Error('Unexpected login response: no token');
  return String(token);
};

export const mapFootfall = (raw: Raw) => num(raw, ['footfall', 'count', 'total']);
export const mapDwell = (raw: Raw) => num(raw, ['avgDwellMinutes', 'averageDwellTime', 'avgDwellTime', 'dwell']);

export const mapOccupancy = (raw: any): OccupancyPoint[] =>
  list(raw, ['buckets', 'data', 'timeseries']).map((r) => ({
    time: time(pick(r, ['utc', 'timestamp', 'time'])) ?? 0,
    count: num(r, ['occupancy', 'count', 'avg']),
  }));

export const mapDemographics = (raw: any): DemographicPoint[] =>
  list(raw, ['buckets', 'data', 'timeseries']).map((r) => ({
    time: time(pick(r, ['utc', 'timestamp', 'time'])) ?? 0,
    male: num(r, ['male', 'maleCount']),
    female: num(r, ['female', 'femaleCount']),
  }));

const gender = (v: unknown): Gender => {
  const s = String(v ?? '').toLowerCase();
  return s === 'male' || s === 'female' ? s : 'unknown';
};

const mapEntry = (r: Raw, i: number): Entry => {
  const entryTime = time(pick(r, ['entryTime', 'entryUtc', 'entry']));
  const exitTime = time(pick(r, ['exitTime', 'exitUtc', 'exit']));
  const dwell = pick(r, ['dwellMinutes', 'dwellTime', 'dwell']);
  return {
    id: String(pick(r, ['id', '_id', 'personId']) ?? `${entryTime}-${i}`),
    name: String(pick(r, ['name', 'personName', 'visitorName']) ?? 'Unknown'),
    gender: gender(pick(r, ['gender', 'sex'])),
    entryTime,
    exitTime,
    dwellMinutes: dwell !== undefined ? Number(dwell)
      : entryTime && exitTime ? (exitTime - entryTime) / 60_000 : null,
  };
};

export const mapEntries = (raw: Raw, page: number, pageSize: number): EntriesPage => {
  const rows = list(raw, ['records', 'data', 'entries']).map(mapEntry);
  const total = Number(pick(raw, ['total', 'totalRecords', 'totalCount']) ?? rows.length);
  return { rows, page, total, totalPages: Number(raw?.totalPages ?? Math.max(1, Math.ceil(total / pageSize))) };
};

export const mapLiveOccupancy = (p: Raw): number | null => {
  const v = Number(pick(p, ['occupancy', 'count', 'siteOccupancy']));
  return Number.isFinite(v) ? v : null;
};

export const mapAlert = (p: Raw): CrowdAlert => {
  const severity = String(p?.severity).toLowerCase();
  return {
    id: String(p?.eventId ?? `${Date.now()}-${Math.random()}`),
    person: String(pick(p, ['personName', 'name']) ?? 'Visitor'),
    action: String(pick(p, ['actionType', 'action'])).toLowerCase().includes('exit') ? 'exit' : 'entry',
    zone: String(pick(p, ['zoneName', 'zone']) ?? 'Unknown zone'),
    site: String(pick(p, ['siteName', 'site']) ?? 'Unknown site'),
    severity: severity === 'medium' || severity === 'high' ? severity : 'low',
    time: time(pick(p, ['ts', 'timestamp'])) ?? Date.now(),
  };
};
