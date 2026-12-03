import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

export const GOOGLE_CLIENT_ID = (
  import.meta.env.VITE_GOOGLE_CLIENT_ID ||
  '1069523596917-5jmuscrnitkplmelubcpumqi1qr0dcc3.apps.googleusercontent.com'
).trim();

export interface AuthUser {
  email: string;
  name: string;
  picture?: string;
  hd: string;
  devBypass?: boolean;
}

export interface VerifyCredentialResult {
  ok: boolean;
  error?: string;
  domain?: string | null;
}

interface AuthContextValue {
  status: 'loading' | 'authenticated' | 'unauthenticated';
  user: AuthUser | null;
  isLocalDev: boolean;
  verifyGoogleCredential: (credential: string) => Promise<VerifyCredentialResult>;
  signOut: () => Promise<void>;
  enterLocalDev: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

const LOCAL_DEV_USER: AuthUser = {
  email: 'dungnv@ikameglobal.com',
  name: 'Nguyễn Việt Dũng',
  hd: 'ikameglobal.com',
  devBypass: true,
};

function computeIsLocalDev(): boolean {
  if (!import.meta.env.DEV) return false;
  if (import.meta.env.VITE_REQUIRE_AUTH === 'true') return false;
  if (typeof window === 'undefined') return false;
  const host = window.location.hostname;
  return host === 'localhost' || host === '127.0.0.1';
}

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const isLocalDev = computeIsLocalDev();
  const [status, setStatus] = useState<'loading' | 'authenticated' | 'unauthenticated'>('loading');
  const [user, setUser] = useState<AuthUser | null>(null);

  useEffect(() => {
    let active = true;

    // Localhost dev convenience (completely stripped out by Vite in production builds)
    if (isLocalDev) {
      const params = new URLSearchParams(window.location.search);
      const previewAuth = params.get('preview_auth') === '1' || params.has('auth_error');
      if (previewAuth) {
        setUser(null);
        setStatus('unauthenticated');
      } else {
        setUser(LOCAL_DEV_USER);
        setStatus('authenticated');
      }
      return;
    }

    // Production: verify HttpOnly Google ID Token cookie directly on Vercel server
    (async () => {
      try {
        const res = await fetch('/api/auth/me', {
          method: 'GET',
          credentials: 'same-origin',
          cache: 'no-store',
        });
        if (!active) return;
        if (!res.ok) {
          setUser(null);
          setStatus('unauthenticated');
          return;
        }
        const data = await res.json();
        if (!active) return;
        if (data.authenticated && data.user && data.user.email) {
          setUser(data.user);
          setStatus('authenticated');
        } else {
          setUser(null);
          setStatus('unauthenticated');
        }
      } catch {
        if (!active) return;
        setUser(null);
        setStatus('unauthenticated');
      }
    })();

    return () => {
      active = false;
    };
  }, [isLocalDev]);

  const verifyGoogleCredential = useCallback(async (credential: string): Promise<VerifyCredentialResult> => {
    try {
      const res = await fetch('/api/auth/google-token', {
        method: 'POST',
        credentials: 'same-origin',
        cache: 'no-store',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ credential }),
      });

      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok && data.user && data.user.email) {
        setUser(data.user);
        setStatus('authenticated');
        return { ok: true };
      }

      return {
        ok: false,
        error: data.error || 'token_verify_failed',
        domain: data.domain || null,
      };
    } catch {
      return { ok: false, error: 'verify_network_error' };
    }
  }, []);

  const signOut = useCallback(async () => {
    try {
      const g = (window as unknown as { google?: { accounts?: { id?: { disableAutoSelect?: () => void } } } })
        .google;
      g?.accounts?.id?.disableAutoSelect?.();
    } catch {
      // ignore GIS unavailable
    }

    if (!isLocalDev) {
      try {
        await fetch('/api/auth/logout', {
          method: 'POST',
          credentials: 'same-origin',
          cache: 'no-store',
        });
      } catch {
        // ignore network error; still clear local state
      }
    }
    setUser(null);
    setStatus('unauthenticated');
  }, [isLocalDev]);

  const enterLocalDev = useCallback(() => {
    if (!isLocalDev) return;
    const url = new URL(window.location.href);
    url.searchParams.delete('preview_auth');
    url.searchParams.delete('auth_error');
    url.searchParams.delete('domain');
    window.history.replaceState({}, '', url.pathname + url.search);
    setUser(LOCAL_DEV_USER);
    setStatus('authenticated');
  }, [isLocalDev]);

  const value = useMemo<AuthContextValue>(
    () => ({
      status,
      user,
      isLocalDev,
      verifyGoogleCredential,
      signOut,
      enterLocalDev,
    }),
    [status, user, isLocalDev, verifyGoogleCredential, signOut, enterLocalDev]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return ctx;
}
