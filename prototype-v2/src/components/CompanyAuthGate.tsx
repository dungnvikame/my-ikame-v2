import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AlertCircle, CheckCircle2, Lock, Moon, ShieldCheck, Sun } from 'lucide-react';
import { GOOGLE_CLIENT_ID, useAuth } from '../context/AuthContext';
import ikameLogo from '../assets/ikame-logo.png';

interface GoogleAccountsId {
  initialize: (config: {
    client_id: string;
    callback: (response: { credential?: string }) => void;
    hosted_domain?: string;
    ux_mode?: 'popup' | 'redirect';
    auto_select?: boolean;
    cancel_on_tap_outside?: boolean;
  }) => void;
  renderButton: (
    parent: HTMLElement,
    options: {
      type?: 'standard' | 'icon';
      theme?: 'outline' | 'filled_blue' | 'filled_black';
      size?: 'large' | 'medium' | 'small';
      text?: 'signin_with' | 'signup_with' | 'continue_with' | 'signin';
      shape?: 'rectangular' | 'pill' | 'circle' | 'square';
      logo_alignment?: 'left' | 'center';
      width?: number;
      locale?: string;
    }
  ) => void;
  disableAutoSelect?: () => void;
}

declare global {
  interface Window {
    google?: {
      accounts?: {
        id?: GoogleAccountsId;
      };
    };
  }
}

function resolveErrorMessage(code: string | null, domain: string | null): string | null {
  if (!code) return null;
  switch (code) {
    case 'domain_not_allowed':
      return domain && domain !== 'unknown'
        ? `Tài khoản đuôi @${domain} không có quyền truy cập. Vui lòng chọn đúng Gmail công ty đuôi @ikameglobal.com.`
        : 'Tài khoản vừa chọn không thuộc hệ thống @ikameglobal.com. Vui lòng chọn đúng Gmail công ty iKame.';
    case 'token_expired':
      return 'Phiên đăng nhập Google đã hết hạn. Vui lòng bấm đăng nhập lại.';
    case 'invalid_audience':
    case 'invalid_issuer':
    case 'invalid_token':
    case 'missing_credential':
      return 'Mã xác thực Google không hợp lệ. Vui lòng thử đăng nhập lại.';
    case 'gis_load_failed':
      return 'Không thể tải nút đăng nhập Google (vui lòng tắt trình chặn script nếu có và tải lại trang).';
    case 'verify_network_error':
      return 'Không thể kết nối máy chủ xác thực lúc này. Nếu bạn đang chạy localhost dev, hãy dùng nút "Vào nhanh bản Local Dev" bên dưới.';
    default:
      return 'Đăng nhập không thành công. Vui lòng sử dụng tài khoản @ikameglobal.com để thử lại.';
  }
}

export const CompanyAuthGate: React.FC = () => {
  const { status, isLocalDev, verifyGoogleCredential, enterLocalDev } = useAuth();
  const gisContainerRef = useRef<HTMLDivElement | null>(null);
  const [gisReady, setGisReady] = useState(false);
  const [verifying, setVerifying] = useState(false);

  const initialParams =
    typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : null;
  const [errorCode, setErrorCode] = useState<string | null>(initialParams?.get('auth_error') || null);
  const [errorDomain, setErrorDomain] = useState<string | null>(initialParams?.get('domain') || null);

  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof document !== 'undefined') {
      return document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    }
    return 'light';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('my-ikame-ds-theme', theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  const handleCredentialResponse = useCallback(
    async (response: { credential?: string }) => {
      if (!response?.credential) {
        setErrorCode('missing_credential');
        setErrorDomain(null);
        return;
      }

      setVerifying(true);
      setErrorCode(null);
      setErrorDomain(null);

      const result = await verifyGoogleCredential(response.credential);
      if (!result.ok) {
        window.google?.accounts?.id?.disableAutoSelect?.();
        setErrorCode(result.error || 'token_verify_failed');
        setErrorDomain(result.domain || null);
        setVerifying(false);
      }
    },
    [verifyGoogleCredential]
  );

  // Load Google Identity Services script only when unauthenticated
  useEffect(() => {
    if (status !== 'unauthenticated') return;
    if (window.google?.accounts?.id) {
      setGisReady(true);
      return;
    }

    const existing = document.querySelector<HTMLScriptElement>(
      'script[src="https://accounts.google.com/gsi/client"]'
    );
    if (existing) {
      const onLoad = () => setGisReady(true);
      const onErr = () => setErrorCode('gis_load_failed');
      existing.addEventListener('load', onLoad);
      existing.addEventListener('error', onErr);
      return () => {
        existing.removeEventListener('load', onLoad);
        existing.removeEventListener('error', onErr);
      };
    }

    const script = document.createElement('script');
    script.src = 'https://accounts.google.com/gsi/client';
    script.async = true;
    script.defer = true;
    script.onload = () => setGisReady(true);
    script.onerror = () => setErrorCode('gis_load_failed');
    document.head.appendChild(script);
  }, [status]);

  // Initialize & render official Google Sign-In button (re-renders cleanly on theme toggle)
  useEffect(() => {
    if (status !== 'unauthenticated' || !gisReady || !gisContainerRef.current) return;
    const gId = window.google?.accounts?.id;
    if (!gId) return;

    gId.initialize({
      client_id: GOOGLE_CLIENT_ID,
      callback: (resp) => {
        void handleCredentialResponse(resp);
      },
      hosted_domain: 'ikameglobal.com',
      ux_mode: 'popup',
      auto_select: false,
      cancel_on_tap_outside: true,
    });

    const container = gisContainerRef.current;
    container.innerHTML = '';
    const targetWidth = Math.min(380, Math.max(260, container.clientWidth || 360));
    gId.renderButton(container, {
      type: 'standard',
      theme: theme === 'dark' ? 'filled_black' : 'outline',
      size: 'large',
      text: 'continue_with',
      shape: 'pill',
      logo_alignment: 'left',
      locale: 'vi',
      width: targetWidth,
    });
  }, [status, gisReady, theme, handleCredentialResponse]);

  const errorMessage = resolveErrorMessage(errorCode, errorDomain);

  if (status === 'loading') {
    return (
      <div className="auth-gate-shell">
        <div className="auth-gate-card auth-gate-loading">
          <img src={ikameLogo} alt="iKame" className="auth-gate-logo" />
          <div className="auth-gate-spinner" aria-hidden="true" />
          <p className="auth-gate-sub" style={{ margin: 0 }}>
            Đang kiểm tra phiên đăng nhập iKame SSO…
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="auth-gate-shell">
      <div className="auth-gate-glow" aria-hidden="true" />

      <button
        type="button"
        className="auth-gate-theme-btn"
        onClick={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
        aria-label={theme === 'dark' ? 'Chuyển sang giao diện Sáng' : 'Chuyển sang giao diện Tối'}
      >
        {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
        <span>{theme === 'dark' ? 'Sáng' : 'Tối'}</span>
      </button>

      <main className="auth-gate-card" role="main">
        <div className="auth-gate-brand">
          <img src={ikameLogo} alt="My iKame" className="auth-gate-logo" />
          <div className="auth-gate-brand-meta">
            <span className="auth-gate-brand-name">My iKame</span>
            <span className="auth-gate-pill">
              <Lock size={11} /> Nội bộ iKame
            </span>
          </div>
        </div>

        <div className="auth-gate-copy">
          <h1 className="auth-gate-title">Đăng nhập bằng tài khoản iKame</h1>
          <p className="auth-gate-sub">
            Bản prototype nội bộ chỉ dành cho thành viên iKame. Vui lòng xác thực bằng Gmail công ty
            có đuôi <strong>@ikameglobal.com</strong> để tiếp tục.
          </p>
        </div>

        {errorMessage && (
          <div className="auth-gate-alert" role="alert">
            <AlertCircle size={16} style={{ flexShrink: 0, marginTop: 1 }} />
            <span>{errorMessage}</span>
          </div>
        )}

        <div className="auth-gate-gis-wrap">
          {verifying ? (
            <div className="auth-gate-verifying">
              <div className="auth-gate-spinner auth-gate-spinner-sm" aria-hidden="true" />
              <span>Đang xác thực tài khoản @ikameglobal.com…</span>
            </div>
          ) : (
            <>
              <div
                ref={gisContainerRef}
                className="auth-gate-gis-slot"
                aria-label="Đăng nhập bằng Google"
              />
              {!gisReady && !errorCode && (
                <div className="auth-gate-verifying">
                  <div className="auth-gate-spinner auth-gate-spinner-sm" aria-hidden="true" />
                  <span>Đang tải nút đăng nhập Google…</span>
                </div>
              )}
            </>
          )}
        </div>

        <div className="auth-gate-checks">
          <div className="auth-gate-check-item">
            <ShieldCheck size={14} className="auth-gate-check-ic" />
            <span>Xác minh chữ ký Google ID Token trực tiếp phía máy chủ Vercel</span>
          </div>
          <div className="auth-gate-check-item">
            <CheckCircle2 size={14} className="auth-gate-check-ic" />
            <span>Chặn tự động mọi tài khoản cá nhân ngoài @ikameglobal.com</span>
          </div>
        </div>

        {isLocalDev && (
          <div className="auth-gate-dev-box">
            <span>Đang chạy ở chế độ xem trước trên localhost</span>
            <button type="button" className="auth-gate-dev-btn" onClick={enterLocalDev}>
              Vào nhanh bản Local Dev
            </button>
          </div>
        )}
      </main>

      <footer className="auth-gate-footer">
        My iKame · Google Workspace SSO · Chỉ dành cho nội bộ iKame Global
      </footer>
    </div>
  );
};
