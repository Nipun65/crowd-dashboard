import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { api } from '../api';
import { useDay } from '../context/DayContext';
import type { Summary } from '../types';
import { dayRanges } from '../utils/date';

export function useSummary() {
  const { day } = useDay();
  return useQuery({
    queryKey: ['summary', day],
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
  return useQuery({ queryKey: ['occupancy', day], queryFn: () => api.occupancy(dayRanges(day).current) });
}

export function useDemographics() {
  const { day } = useDay();
  return useQuery({ queryKey: ['demographics', day], queryFn: () => api.demographics(dayRanges(day).current) });
}

export function useEntries(page: number, pageSize: number) {
  const { day } = useDay();
  return useQuery({
    queryKey: ['entries', day, page, pageSize],
    queryFn: () => api.entries(dayRanges(day).current, page, pageSize),
    placeholderData: keepPreviousData,
  });
}
