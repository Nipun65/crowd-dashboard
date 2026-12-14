import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import { io } from 'socket.io-client';
import { tokenStore } from '../api/client';
import { mapAlert, mapLiveOccupancy } from '../api/mappers';
import { SOCKET_EVENTS } from '../config/api';
import { env } from '../config/env';
import type { CrowdAlert } from '../types';

interface Live {
  alerts: CrowdAlert[];
  occupancy: number | null;
  connected: boolean;
  unread: number;
  markRead: () => void;
}

const LiveContext = createContext<Live | null>(null);

// Lives in the layout so alerts keep arriving on every page.
export function LiveProvider({ children }: { children: ReactNode }) {
  const [alerts, setAlerts] = useState<CrowdAlert[]>([]);
  const [occupancy, setOccupancy] = useState<number | null>(null);
  const [connected, setConnected] = useState(false);
  const [unread, setUnread] = useState(0);
  const markRead = useCallback(() => setUnread(0), []);

  useEffect(() => {
    const push = (a: CrowdAlert) => {
      setAlerts((list) => [a, ...list].slice(0, 30));
      setUnread((n) => n + 1);
    };

    if (env.useMock) {
      let n = 0;
      let count = 734;
      setConnected(true);
      setOccupancy(count);
      const timer = setInterval(() => {
        const action = Math.random() > 0.45 ? 'entry' : 'exit';
        count += action === 'entry' ? 1 : -1;
        setOccupancy(count);
        n += 1;
        push({
          id: `a${n}`,
          person: ['Ahmad', 'Mathew', 'Rony'][n % 3],
          action,
          zone: ['Zone A', 'Zone B'][n % 2],
          site: env.siteName,
          severity: (['low', 'medium', 'high'] as const)[n % 3],
          time: Date.now(),
        });
      }, 4000);
      return () => clearInterval(timer);
    }

    const socket = io(env.socketUrl, { auth: { token: tokenStore.get() } });
    socket.on('connect', () => setConnected(true));
    socket.on('disconnect', () => setConnected(false));
    socket.on(SOCKET_EVENTS.liveOccupancy, (p) => {
      const value = mapLiveOccupancy(p);
      if (value !== null) setOccupancy(value);
    });
    socket.on(SOCKET_EVENTS.alert, (p) => push(mapAlert(p)));
    return () => { socket.disconnect(); };
  }, []);

  return <LiveContext.Provider value={{ alerts, occupancy, connected, unread, markRead }}>{children}</LiveContext.Provider>;
}

export function useLive() {
  const ctx = useContext(LiveContext);
  if (!ctx) throw new Error('useLive must be used inside LiveProvider');
  return ctx;
}
