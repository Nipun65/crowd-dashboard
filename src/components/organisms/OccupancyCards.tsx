import { useDay } from '../../context/DayContext';
import { useLive } from '../../context/LiveContext';
import { useSummary } from '../../hooks/useAnalytics';
import { formatDwell } from '../../utils/date';
import { Card } from '../atoms/Card';
import { QueryState } from '../molecules/QueryState';
import { Stat } from '../molecules/Stat';

export function OccupancyCards() {
  const { isToday } = useDay();
  const { occupancy } = useLive();
  const { data, isPending, error, refetch } = useSummary();
  return (
    <div className="stats">
      <Card className="stats__pair">
        <Stat label="Live Occupancy" value={isToday ? occupancy?.toLocaleString() ?? '—' : '—'}
          note={isToday ? 'Updates in real time' : 'Only available for today'} />
        <QueryState loading={isPending} error={error} onRetry={refetch}>
          {data && <Stat label="Today’s Footfall" value={data.footfall.toLocaleString()}
            current={data.footfall} previous={data.footfallPrevious} />}
        </QueryState>
      </Card>
      <Card>
        <QueryState loading={isPending} error={error} onRetry={refetch}>
          {data && <Stat label="Avg Dwell Time" value={formatDwell(data.dwellMinutes)}
            current={data.dwellMinutes} previous={data.dwellPrevious} />}
        </QueryState>
      </Card>
    </div>
  );
}
