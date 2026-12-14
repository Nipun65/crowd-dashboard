import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { useDay } from '../../context/DayContext';
import { useDemographics } from '../../hooks/useAnalytics';
import { timeAxis, yTitle } from '../../utils/chart';
import { formatTime } from '../../utils/date';
import { ChartCard } from '../molecules/ChartCard';
import { QueryState } from '../molecules/QueryState';

const SERIES = [
  { key: 'male', label: 'Male', color: 'var(--series-male)' },
  { key: 'female', label: 'Female', color: 'var(--series-female)' },
] as const;

export function DemographicsChart() {
  const { day } = useDay();
  const { data, isPending, error, refetch } = useDemographics();
  return (
    <ChartCard title="Demographics Analysis" legend={[...SERIES]}>
      <QueryState loading={isPending} error={error} empty={!data?.length} onRetry={refetch}>
        <ResponsiveContainer width="100%" height={320}>
          <AreaChart data={data} margin={{ top: 8, right: 12, bottom: 16 }}>
            <CartesianGrid stroke="var(--grid)" strokeDasharray="4 4" />
            <XAxis {...timeAxis(day, data)} />
            <YAxis allowDecimals={false} tickLine={false} axisLine={false} label={yTitle} />
            <Tooltip labelFormatter={(v) => formatTime(Number(v))} />
            {SERIES.map((s) => (
              <Area key={s.key} dataKey={s.key} name={s.label} stroke={s.color} strokeWidth={2} fill={s.color} fillOpacity={0.08} />
            ))}
          </AreaChart>
        </ResponsiveContainer>
      </QueryState>
    </ChartCard>
  );
}
