import { Calendar04Icon } from '@hugeicons/core-free-icons';
import { useRef } from 'react';
import { useDay } from '../../context/DayContext';
import { fromInputValue, toInputValue } from '../../utils/date';
import { Icon } from '../atoms/Icon';

export function DateField() {
  const { day, isToday, setDay } = useDay();
  const input = useRef<HTMLInputElement>(null);
  return (
    <div className="date-field">
      <button type="button" onClick={() => input.current?.showPicker()}>
        <Icon icon={Calendar04Icon} />
        {isToday ? 'Today' : new Date(day).toLocaleDateString([], { day: 'numeric', month: 'short', year: 'numeric' })}
      </button>
      <input ref={input} type="date" tabIndex={-1} aria-label="Select date" value={toInputValue(day)}
        max={toInputValue(Date.now())} onChange={(e) => e.target.value && setDay(fromInputValue(e.target.value))} />
    </div>
  );
}
