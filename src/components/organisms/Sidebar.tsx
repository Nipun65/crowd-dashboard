import { Home03Icon, LoginSquare02Icon, Menu01Icon, ShutDownIcon } from '@hugeicons/core-free-icons';
import { useAuth } from '../../context/AuthContext';
import { Icon } from '../atoms/Icon';
import { NavItem } from '../molecules/NavItem';

export function Sidebar({ onToggle }: { onToggle: () => void }) {
  const { logout } = useAuth();
  return (
    <aside className="sidebar">
      <div className="sidebar__top">
        <img src="/assets/logo-white.png" alt="Kloudspot" width={127} height={40} />
        <button type="button" className="icon-btn" onClick={onToggle} aria-label="Toggle menu">
          <Icon icon={Menu01Icon} size={24} />
        </button>
      </div>
      <nav>
        <NavItem to="/" icon={Home03Icon} label="Overview" />
        <NavItem to="/entries" icon={LoginSquare02Icon} label="Crowd Entries" />
      </nav>
      <button type="button" className="nav-item sidebar__logout" onClick={logout} title="Logout">
        <Icon icon={ShutDownIcon} />
        <span>Logout</span>
      </button>
    </aside>
  );
}
