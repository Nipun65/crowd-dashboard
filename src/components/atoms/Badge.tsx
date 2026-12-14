import type { ReactNode } from 'react';

export type Tone = 'good' | 'warning' | 'critical';

export const Badge = ({ tone, children }: { tone: Tone; children: ReactNode }) => (
  <span className={`badge badge--${tone}`}>{children}</span>
);
