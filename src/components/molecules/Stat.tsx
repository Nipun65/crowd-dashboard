import { TradeDownIcon, TradeUpIcon } from '@hugeicons/core-free-icons';
import { Icon } from '../atoms/Icon';

interface Props { label: string; value: string; current?: number; previous?: number; note?: string }

export function Stat({ label, value, current, previous, note }: Props) {
  const change = current !== undefined && previous ? Math.round(((current - previous) / previous) * 100) : null;
  return (
    <div className="stat">
      <span className="stat__label">{label}</span>
      <strong className="stat__value">{value}</strong>
      {change === null ? (
        <span className="stat__note">{note ?? 'No comparison available'}</span>
      ) : (
        <>
          <span className={change >= 0 ? 'up' : 'down'}><Icon icon={change >= 0 ? TradeUpIcon : TradeDownIcon} size={16} /></span>
          <span className="stat__note">
            {change === 0 ? 'Same as yesterday' : `${Math.abs(change)}% ${change > 0 ? 'More' : 'Less'} than yesterday`}
          </span>
        </>
      )}
    </div>
  );
}
