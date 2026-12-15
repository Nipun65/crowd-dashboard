import { ENDPOINTS } from '../config/api';
import { env } from '../config/env';
import type { DateRange } from '../types';
import { post } from './client';
import * as map from './mappers';
import * as mock from './mock';

// Request body is an ASSUMPTION; confirm field names in Swagger.
const body = (r: DateRange) => ({ siteId: env.siteId, fromUtc: r.from, toUtc: r.to });

export const api = {
  async login(email: string, password: string): Promise<string> {
    if (env.useMock) {
      if (!email || password.length < 4) throw new Error('Invalid email or password');
      return 'mock-token';
    }
    return map.mapToken(await post(ENDPOINTS.login, { email, password }));
  },
  async footfall(r: DateRange) {
    return env.useMock ? mock.mockFootfall(r) : map.mapFootfall(await post(ENDPOINTS.footfall, body(r)));
  },
  async dwell(r: DateRange) {
    return env.useMock ? mock.mockDwell(r) : map.mapDwell(await post(ENDPOINTS.dwell, body(r)));
  },
  async occupancy(r: DateRange) {
    return env.useMock ? mock.mockOccupancy(r) : map.mapOccupancy(await post(ENDPOINTS.occupancy, body(r)));
  },
  async demographics(r: DateRange) {
    return env.useMock ? mock.mockDemographics(r) : map.mapDemographics(await post(ENDPOINTS.demographics, body(r)));
  },
  async entries(r: DateRange, page: number, pageSize: number) {
    if (env.useMock) return mock.mockEntries(r, page, pageSize);
    const raw = await post<Record<string, unknown>>(ENDPOINTS.entries, { ...body(r), pageNumber: page, pageSize });
    return map.mapEntries(raw, page, pageSize);
  },
};

const STORAGE_KEY = 'data-source'; // 'mock' | 'real'
let sourceVersion = 0;
const listeners = new Set<() => void>();

try {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved === 'mock') env.useMock = true;
  if (saved === 'real') env.useMock = false;
} catch {
}

export function setDataSource(source: 'mock' | 'real') {
  const useMock = source === 'mock';
  if (env.useMock === useMock) return;
  env.useMock = useMock;
  try {
    localStorage.setItem(STORAGE_KEY, source);
  } catch {
    /* ignore */
  }
  sourceVersion++;
  listeners.forEach((l) => l()); // tells every subscriber to refetch
}

export const getDataSource = (): 'mock' | 'real' => (env.useMock ? 'mock' : 'real');
export const getDataSourceVersion = () => sourceVersion;
export const subscribeDataSource = (l: () => void) => {
  listeners.add(l);
  return () => {
    listeners.delete(l);
  };
};