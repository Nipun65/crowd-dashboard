import { useState } from 'react';
import { useDay } from '../../context/DayContext';
import { useEntries } from '../../hooks/useAnalytics';
import { formatClock, formatTime } from '../../utils/date';
import { Avatar } from '../atoms/Avatar';
import { Card } from '../atoms/Card';
import { Pagination } from '../molecules/Pagination';
import { QueryState } from '../molecules/QueryState';

const PAGE_SIZE = 11;

function Table() {
  const [page, setPage] = useState(1);
  const { data, isPending, error, refetch } = useEntries(page, PAGE_SIZE);
  return (
    <QueryState loading={isPending} error={error} empty={!data?.rows.length} onRetry={refetch}>
      {data && (
        <>
          <Card className="table-card">
            <table>
              <thead><tr><th>Name</th><th>Sex</th><th>Entry</th><th>Exit</th><th>Dwell Time</th></tr></thead>
              <tbody>
                {data.rows.map((r) => (
                  <tr key={r.id}>
                    <td><span className="person"><Avatar name={r.name} />{r.name}</span></td>
                    <td className="capitalize">{r.gender}</td>
                    <td>{formatTime(r.entryTime)}</td>
                    <td>{formatTime(r.exitTime)}</td>
                    <td>{formatClock(r.dwellMinutes)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
          <Pagination page={data.page} totalPages={data.totalPages} onChange={setPage} />
        </>
      )}
    </QueryState>
  );
}

// Keyed by day so changing the date returns to page 1.
export function EntriesTable() {
  const { day } = useDay();
  return <Table key={day} />;
}
