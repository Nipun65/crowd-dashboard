import { ArrowDown01Icon, Location01Icon, Notification01Icon } from '@hugeicons/core-free-icons';
import { env } from '../../config/env';
import { useLive } from '../../context/LiveContext';
import { Avatar } from '../atoms/Avatar';
import { Icon } from '../atoms/Icon';
import { DataSourceSelect } from './DataSourceSelect';

export function Topbar({ onOpenAlerts }: { onOpenAlerts: () => void }) {
  const { unread } = useLive();
  return (
    <header className="topbar">
      <span className="topbar_title">Crowd Solutions</span>
      <span className="site">
        <Icon icon={Location01Icon} size={16} />
        {env.siteName}
        <Icon icon={ArrowDown01Icon} size={16} />
      </span>
      <DataSourceSelect />
      {env.useMock && <span className="sample">Sample data</span>}
      {/* Visual only: translations are outside the brief. */}
      <span className="lang" aria-hidden><b>En</b><span>ع</span></span>
      <button type="button" className="icon-btn bell" onClick={onOpenAlerts}
        aria-label={unread ? `Alerts, ${unread} new` : 'Alerts'}>
        <Icon icon={Notification01Icon} size={24} />
        {unread > 0 && <i />}
      </button>
      <Avatar name="User" size={32} />
    </header>
  );
}
