import { Area, AreaChart, CartesianGrid, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { useDay } from '../../context/DayContext';
import { useOccupancy } from '../../hooks/useAnalytics';
import { formatTime } from '../../utils/date';
import { timeAxis, yTitle } from '../../utils/chart';
import { ChartCard } from '../molecules/ChartCard';
import { QueryState } from '../molecules/QueryState';

export function OccupancyChart() {
  const { day, isToday } = useDay();
  const { data, isPending, error, refetch } = useOccupancy();
  const now = Date.now();
  return (
    <ChartCard title="Overall Occupancy" legend={[{ label: 'Occupancy', color: 'var(--primary)' }]}>
      <QueryState loading={isPending} error={error} empty={!data?.length} onRetry={refetch}>
        <ResponsiveContainer width="100%" height={220}>
          <AreaChart data={data} margin={{ top: 22, right: 12, bottom: 16 }}>
            <defs>
              <linearGradient id="occ" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="var(--series-male)" stopOpacity={0.25} />
                <stop offset="1" stopColor="var(--series-male)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="var(--grid)" strokeDasharray="4 4" />
            <XAxis {...timeAxis(day, data)} />
            <YAxis allowDecimals={false} tickLine={false} axisLine={false} label={yTitle} />
            <Tooltip labelFormatter={(v) => formatTime(Number(v))} />
            <Area type="linear" dataKey="count" name="Occupancy" stroke="var(--series-male)" strokeWidth={2} fill="url(#occ)" />
            {isToday && (
              <ReferenceLine x={now} ifOverflow="extendDomain" stroke="var(--live)" strokeDasharray="4 3" strokeWidth={2}
                label={{ value: 'LIVE', position: 'top', fill: 'var(--live)', fontSize: 10, fontWeight: 700 }} />
            )}
          </AreaChart>
        </ResponsiveContainer>
      </QueryState>
    </ChartCard>
  );
}
