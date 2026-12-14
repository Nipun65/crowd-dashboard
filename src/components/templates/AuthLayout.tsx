import type { ReactNode } from 'react';

export const AuthLayout = ({ children }: { children: ReactNode }) => (
  <main className="auth">
    <h1>Welcome to the<br />Crowd Management System</h1>
    {children}
  </main>
);
