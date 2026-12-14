import type { ReactNode } from 'react';
import { Button } from '../atoms/Button';
import { Spinner } from '../atoms/Spinner';

interface Props { loading: boolean; error: Error | null; empty?: boolean; onRetry: () => void; children: ReactNode }

export function QueryState({ loading, error, empty, onRetry, children }: Props) {
  if (loading) return <div className="state"><Spinner /></div>;
  if (error)
    return (
      <div className="state" role="alert">
        <p>{error.message}</p>
        <Button variant="ghost" onClick={onRetry}>Try again</Button>
      </div>
    );
  if (empty) return <div className="state">No data for today yet.</div>;
  return <>{children}</>;
}
