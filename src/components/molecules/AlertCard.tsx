import { Location01Icon } from '@hugeicons/core-free-icons';
import type { CrowdAlert } from '../../types';
import { formatTime } from '../../utils/date';
import { Badge, type Tone } from '../atoms/Badge';
import { Icon } from '../atoms/Icon';

const TONE: Record<CrowdAlert['severity'], Tone> = { low: 'good', medium: 'warning', high: 'critical' };

export const AlertCard = ({ alert, latest }: { alert: CrowdAlert; latest: boolean }) => (
  <li className={`alert-card${latest ? ' alert-card--latest' : ''}`}>
    <time>
      {new Date(alert.time).toLocaleDateString('en-US', { month: 'long', day: '2-digit', year: 'numeric' }).replace(',', '')}{' '}
      <b>{formatTime(alert.time)}</b>
    </time>
    <strong>{alert.person} {alert.action === 'entry' ? 'Entered' : 'Exited'}</strong>
    <div>
      <span><Icon icon={Location01Icon} size={16} />{alert.zone}</span>
      <Badge tone={TONE[alert.severity]}>{alert.severity}</Badge>
    </div>
  </li>
);
