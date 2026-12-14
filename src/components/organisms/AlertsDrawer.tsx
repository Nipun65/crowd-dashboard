import { Cancel01Icon } from '@hugeicons/core-free-icons';
import { useEffect, useRef } from 'react';
import { useLive } from '../../context/LiveContext';
import { Icon } from '../atoms/Icon';
import { AlertCard } from '../molecules/AlertCard';

export function AlertsDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { alerts, connected, markRead } = useLive();
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (open) dialog.current?.showModal();
    else dialog.current?.close();
  }, [open]);
  useEffect(() => {
    if (open) markRead();
  }, [open, alerts, markRead]);

  return (
    <dialog ref={dialog} className="drawer" onClose={onClose}
      onClick={(e) => e.target === dialog.current && onClose()}>
      <div className="drawer__body">
        <header>
          <h2>Alerts</h2>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close alerts">
            <Icon icon={Cancel01Icon} />
          </button>
        </header>
        {!connected && <p className="muted">Reconnecting to live updates…</p>}
        {alerts.length === 0 ? <div className="state">No alerts yet.</div> : (
          <ul>{alerts.map((a, i) => <AlertCard key={a.id} alert={a} latest={i === 0} />)}</ul>
        )}
      </div>
    </dialog>
  );
}
