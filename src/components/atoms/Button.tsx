import type { ButtonHTMLAttributes } from 'react';

type Props = ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'ghost' };

export const Button = ({ variant = 'primary', className = '', ...props }: Props) => (
  <button type="button" className={`btn btn--${variant} ${className}`} {...props} />
);
