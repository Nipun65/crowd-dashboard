import { ManIcon, WomanIcon } from '@hugeicons/core-free-icons';
import { Cell, Pie, PieChart, ResponsiveContainer } from 'recharts';
import { useDemographics } from '../../hooks/useAnalytics';
import { Icon } from '../atoms/Icon';
import { ChartCard } from '../molecules/ChartCard';
import { QueryState } from '../molecules/QueryState';

export function DemographicsDonut() {
  const { data, isPending, error, refetch } = useDemographics();
  const male = data?.reduce((s, p) => s + p.male, 0) ?? 0;
  const female = data?.reduce((s, p) => s + p.female, 0) ?? 0;
  const malePct = male + female ? Math.round((male / (male + female)) * 100) : 0;
  const parts = [
    { name: 'Males', value: male, pct: malePct, color: 'var(--series-male)', icon: ManIcon },
    { name: 'Females', value: female, pct: 100 - malePct, color: 'var(--series-female)', icon: WomanIcon },
  ];
  return (
    <ChartCard title="Chart of Demographics">
      <QueryState loading={isPending} error={error} empty={!(male + female)} onRetry={refetch}>
        <div className="donut">
          <ResponsiveContainer width="100%" height={180}>
            <PieChart>
              <Pie data={parts} dataKey="value" innerRadius={62} outerRadius={80} paddingAngle={4} cornerRadius={5} stroke="none">
                {parts.map((p) => <Cell key={p.name} fill={p.color} />)}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
          <div className="donut__center">Total Crowd<b>100%</b></div>
        </div>
        <ul className="donut__legend">
          {parts.map((p) => (
            <li key={p.name}>
              <span style={{ color: p.color }}><Icon icon={p.icon} /></span>
              <b>{p.pct}%</b> {p.name}
            </li>
          ))}
        </ul>
      </QueryState>
    </ChartCard>
  );
}
