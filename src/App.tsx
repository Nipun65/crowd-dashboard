import { lazy, Suspense } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { Spinner } from './components/atoms/Spinner';
import { DashboardLayout } from './components/templates/DashboardLayout';
import { useAuth } from './context/AuthContext';
import LoginPage from './pages/LoginPage';

const DashboardPage = lazy(() => import('./pages/DashboardPage'));
const EntriesPage = lazy(() => import('./pages/EntriesPage'));

export default function App() {
  const { token } = useAuth();
  return (
    <Suspense fallback={<div className="state"><Spinner /></div>}>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route element={token ? <DashboardLayout /> : <Navigate to="/login" replace />}>
          <Route index element={<DashboardPage />} />
          <Route path="entries" element={<EntriesPage />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Suspense>
  );
}
