import type { ReactNode } from 'react';
import { Card } from '../atoms/Card';

export interface LegendEntry { label: string; color: string }

export const ChartCard = ({ title, legend, children }: { title: string; legend?: LegendEntry[]; children: ReactNode }) => (
  <Card className="chart-card">
    <header>
      <h3>{title}</h3>
      {legend && (
        <ul>
          {legend.map((l) => <li key={l.label}><i style={{ background: l.color }} />{l.label}</li>)}
        </ul>
      )}
    </header>
    {children}
  </Card>
);
