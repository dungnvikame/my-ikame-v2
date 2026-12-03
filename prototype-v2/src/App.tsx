import React, { Suspense } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { CompanyAuthGate } from './components/CompanyAuthGate';
import ikameLogo from './assets/ikame-logo.png';

const AuthenticatedApp = React.lazy(() => import('./AuthenticatedApp'));

const GateRouter: React.FC = () => {
  const { status } = useAuth();

  if (status !== 'authenticated') {
    return <CompanyAuthGate />;
  }

  return (
    <Suspense
      fallback={
        <div className="auth-gate-shell">
          <div className="auth-gate-card auth-gate-loading">
            <img src={ikameLogo} alt="My iKame" className="auth-gate-logo" />
            <div className="auth-gate-spinner" aria-hidden="true" />
            <p className="auth-gate-sub" style={{ margin: 0 }}>
              Đang mở không gian làm việc My iKame…
            </p>
          </div>
        </div>
      }
    >
      <AuthenticatedApp />
    </Suspense>
  );
};

export const App: React.FC = () => {
  return (
    <AuthProvider>
      <GateRouter />
    </AuthProvider>
  );
};

export default App;
