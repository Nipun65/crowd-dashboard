import { ViewIcon, ViewOffSlashIcon } from '@hugeicons/core-free-icons';
import { useState, type InputHTMLAttributes } from 'react';
import { Icon } from '../atoms/Icon';
import { OutlinedField } from './OutlinedField';

type Props = InputHTMLAttributes<HTMLInputElement> & { label: string; id: string };

export function PasswordField(props: Props) {
  const [visible, setVisible] = useState(false);
  return (
    <OutlinedField
      {...props}
      type={visible ? 'text' : 'password'}
      trailing={
        <button type="button" className="icon-btn" onClick={() => setVisible((v) => !v)}
          aria-label={visible ? 'Hide password' : 'Show password'}>
          <Icon icon={visible ? ViewOffSlashIcon : ViewIcon} />
        </button>
      }
    />
  );
}
