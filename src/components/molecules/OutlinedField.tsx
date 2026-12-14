import type { InputHTMLAttributes, ReactNode } from 'react';
import { Input } from '../atoms/Input';

type Props = InputHTMLAttributes<HTMLInputElement> & { label: string; id: string; trailing?: ReactNode };

export const OutlinedField = ({ label, id, trailing, ...props }: Props) => (
  <div className="outlined">
    <label htmlFor={id}>{label} *</label>
    <Input id={id} required {...props} />
    {trailing}
  </div>
);
