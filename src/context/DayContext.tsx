import { createContext, useContext, useState, type ReactNode } from 'react';
import { startOfDay } from '../utils/date';

interface Day { day: number; isToday: boolean; setDay: (day: number) => void }

const DayContext = createContext<Day | null>(null);

export function DayProvider({ children }: { children: ReactNode }) {
  const [day, setDay] = useState(() => startOfDay(Date.now()));
  return <DayContext.Provider value={{ day, setDay, isToday: day === startOfDay(Date.now()) }}>{children}</DayContext.Provider>;
}

export function useDay() {
  const ctx = useContext(DayContext);
  if (!ctx) throw new Error('useDay must be used inside DayProvider');
  return ctx;
}
