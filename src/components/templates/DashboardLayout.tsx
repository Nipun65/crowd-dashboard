import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { DayProvider } from '../../context/DayContext';
import { LiveProvider } from '../../context/LiveContext';
import { AlertsDrawer } from '../organisms/AlertsDrawer';
import { Sidebar } from '../organisms/Sidebar';
import { Topbar } from '../organisms/Topbar';

export function DashboardLayout() {
  const [collapsed, setCollapsed] = useState(false);
  const [alertsOpen, setAlertsOpen] = useState(false);
  return (
    <DayProvider>
      <LiveProvider>
        <div className={`shell${collapsed ? ' shell--collapsed' : ''}`}>
          <Sidebar onToggle={() => setCollapsed((c) => !c)} />
          <div className="main">
            <Topbar onOpenAlerts={() => setAlertsOpen(true)} />
            <main className="content"><Outlet /></main>
          </div>
        </div>
        <AlertsDrawer open={alertsOpen} onClose={() => setAlertsOpen(false)} />
      </LiveProvider>
    </DayProvider>
  );
}
