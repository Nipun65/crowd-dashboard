import { Navigate } from 'react-router-dom';
import { LoginForm } from '../components/organisms/LoginForm';
import { AuthLayout } from '../components/templates/AuthLayout';
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
  const { token } = useAuth();
  if (token) return <Navigate to="/" replace />;
  return <AuthLayout><LoginForm /></AuthLayout>;
}
