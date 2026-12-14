import type { IconSvgElement } from '@hugeicons/react';
import { NavLink } from 'react-router-dom';
import { Icon } from '../atoms/Icon';

export const NavItem = ({ to, icon, label }: { to: string; icon: IconSvgElement; label: string }) => (
  <NavLink to={to} end className="nav-item" title={label}>
    <Icon icon={icon} />
    <span>{label}</span>
  </NavLink>
);
