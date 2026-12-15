import { useQuery } from '@tanstack/react-query';
import { useSyncExternalStore } from 'react';
import { api, getDataSource, subscribeDataSource } from '../api';
import { useDay } from '../context/DayContext';
import type { Summary } from '../types';
import { dayRanges } from '../utils/date';

// re-renders on dropdown change and returns 'mock' | 'real'
function useSource() {
  return useSyncExternalStore(subscribeDataSource, getDataSource);
}

export function useSummary() {
  const { day } = useDay();
  const source = useSource();
  return useQuery({
    queryKey: ['summary', source, day],
    queryFn: async (): Promise<Summary> => {
      const { current, previous } = dayRanges(day);
      const [footfall, footfallPrevious, dwellMinutes, dwellPrevious] = await Promise.all([
        api.footfall(current), api.footfall(previous), api.dwell(current), api.dwell(previous),
      ]);
      return { footfall, footfallPrevious, dwellMinutes, dwellPrevious };
    },
  });
}

export function useOccupancy() {
  const { day } = useDay();
  const source = useSource();
  return useQuery({ queryKey: ['occupancy', source, day], queryFn: () => api.occupancy(dayRanges(day).current) });
}

export function useDemographics() {
  const { day } = useDay();
  const source = useSource();
  return useQuery({ queryKey: ['demographics', source, day], queryFn: () => api.demographics(dayRanges(day).current) });
}

export function useEntries(page: number, pageSize: number) {
  const { day } = useDay();
  const source = useSource();
  return useQuery({
    queryKey: ['entries', source, day, page, pageSize],
    queryFn: () => api.entries(dayRanges(day).current, page, pageSize),
    // only keep old data when the source is the same, so sample rows don't flash while live data loads
    placeholderData: (prev, prevQuery) => (prevQuery?.queryKey[1] === source ? prev : undefined),
  });
}