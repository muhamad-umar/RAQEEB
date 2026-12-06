import {
  ArrowRight,
  Eye,
  EyeOff,
  Globe,
  Lock,
  Mail,
  ShieldCheck,
  Sparkles,
  TriangleAlert,
} from 'lucide-react';
import { useState } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import Button from '../components/common/Button';
import InputField from '../components/forms/InputField';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';

export default function Login() {
  const { isAuthenticated, login } = useAuth();
  const { isUrdu, toggleLanguage, t } = useLanguage();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({ email: '', password: '' });
  const [submitError, setSubmitError] = useState('');
  const [loading, setLoading] = useState(false);

  if (isAuthenticated) {
    const dest = location.state?.from?.pathname || '/';
    return <Navigate to={dest} replace />;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitError('');

    const nextErrors = { email: '', password: '' };
    const trimmedEmail = email.trim();
    if (!trimmedEmail) {
      nextErrors.email = t.loginErrEmailRequired;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      nextErrors.email = t.loginErrEmailInvalid;
    }

    if (!password) {
      nextErrors.password = t.loginErrPassRequired;
    }

    setFieldErrors(nextErrors);
    if (nextErrors.email || nextErrors.password) return;

    setLoading(true);
    try {
      await login(trimmedEmail, password);
      const dest = location.state?.from?.pathname || '/';
      navigate(dest, { replace: true });
    } catch {
      setSubmitError(t.loginErrInvalidCreds);
    } finally {
      setLoading(false);
    }
  }

  function handleFillDemo() {
    setEmail('citizen@raqeeb.demo');
    setPassword('Raqeeb@123');
    setFieldErrors({ email: '', password: '' });
    setSubmitError('');
  }

  return (
    <main
      style={{
        minHeight: '100dvh',
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: 'var(--color-bg)',
      }}
    >
      {/* Clean Solid Emerald Brand Hero */}
      <header
        className="anim-hero-in"
        style={{
          backgroundColor: 'var(--color-primary)',
          padding: '16px 20px 54px',
          borderBottomLeftRadius: '24px',
          borderBottomRightRadius: '24px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          gap: '10px',
          position: 'relative',
        }}
      >
        <div style={{ width: '100%', display: 'flex', justifyContent: 'flex-end' }}>
          <button
            type="button"
            className="lang-pill-btn"
            onClick={toggleLanguage}
            aria-label={isUrdu ? 'Switch language to English' : 'Switch language to Urdu'}
          >
            <Globe size={14} strokeWidth={2} aria-hidden="true" />
            {isUrdu ? (
              <span className="ltr-num" style={{ fontWeight: 600 }}>EN</span>
            ) : (
              <span className="urdu-text--compact" dir="rtl" lang="ur" style={{ fontSize: '11.5px', fontWeight: 500 }}>
                اردو
              </span>
            )}
          </button>
        </div>

        <div
          className="anim-logo-pop"
          style={{
            width: '84px',
            height: '84px',
            borderRadius: '20px',
            backgroundColor: '#ffffff',
            padding: '8px',
            boxShadow: '0 10px 24px rgba(8, 27, 25, 0.22)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <img
            src="/assets/logo/raqeeb-logo-main.png"
            alt="RAQEEB"
            style={{ width: '100%', height: '100%', objectFit: 'contain' }}
          />
        </div>

        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            padding: '4px 12px',
            borderRadius: '999px',
            backgroundColor: 'rgba(224, 238, 234, 0.14)',
            border: '1px solid rgba(255, 255, 255, 0.22)',
            color: '#e0eeea',
            fontSize: '11px',
            fontWeight: 700,
            letterSpacing: isUrdu ? '0' : '0.04em',
            textTransform: isUrdu ? 'none' : 'uppercase',
            lineHeight: isUrdu ? '22px' : '16px',
          }}
        >
          <ShieldCheck size={13} aria-hidden="true" />
          <span>{t.citizenPortalBadge}</span>
        </div>

        <p
          className="urdu-text"
          dir="rtl"
          lang="ur"
          style={{
            margin: 0,
            fontSize: '15px',
            lineHeight: '28px',
            color: '#ffffff',
            opacity: 0.95,
          }}
        >
          رقیب — نظر سے اثر تک
        </p>
      </header>

      {/* Overlapping Elevated Sign-In Card */}
      <div
        style={{
          padding: '0 16px 24px',
          marginTop: '-32px',
          position: 'relative',
          zIndex: 2,
          display: 'flex',
          flexDirection: 'column',
          gap: '14px',
          flex: 1,
        }}
      >
        <form
          onSubmit={handleSubmit}
          noValidate
          className="anim-card-in"
          style={{
            backgroundColor: 'var(--color-surface)',
            border: '1px solid var(--color-border)',
            borderRadius: 'var(--radius-hero)',
            padding: '20px 16px',
            boxShadow: '0 10px 28px rgba(8, 27, 25, 0.08)',
            display: 'flex',
            flexDirection: 'column',
            gap: '14px',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            <h1
              style={{
                margin: 0,
                fontSize: isUrdu ? '20px' : '22px',
                lineHeight: isUrdu ? '36px' : '28px',
                fontWeight: 700,
                color: 'var(--color-text)',
              }}
            >
              {t.loginTitle}
            </h1>
            <p
              style={{
                margin: 0,
                fontSize: '13px',
                lineHeight: isUrdu ? '26px' : '18px',
                color: 'var(--color-text-muted)',
              }}
            >
              {t.loginSubtitle}
            </p>
          </div>

          {submitError && (
            <div
              role="alert"
              className="anim-alert-in"
              style={{
                backgroundColor: 'var(--color-error-bg)',
                border: '1px solid var(--color-error)',
                borderRadius: 'var(--radius-card)',
                padding: '10px 12px',
                display: 'flex',
                alignItems: 'flex-start',
                gap: '8px',
                color: 'var(--color-error)',
                fontSize: '12px',
                lineHeight: isUrdu ? '24px' : '17px',
                fontWeight: 600,
              }}
            >
              <TriangleAlert size={16} style={{ flexShrink: 0, marginTop: '3px' }} />
              <span>{submitError}</span>
            </div>
          )}

          <InputField
            id="login-email"
            label={t.loginEmailLabel}
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (fieldErrors.email) setFieldErrors((p) => ({ ...p, email: '' }));
            }}
            placeholder="citizen@raqeeb.demo"
            autoComplete="email"
            error={fieldErrors.email}
            disabled={loading}
            rightSlot={
              <span
                aria-hidden="true"
                style={{
                  width: '36px',
                  height: '36px',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--color-text-muted)',
                }}
              >
                <Mail size={17} />
              </span>
            }
          />

          <InputField
            id="login-password"
            label={t.loginPasswordLabel}
            type={showPassword ? 'text' : 'password'}
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              if (fieldErrors.password) setFieldErrors((p) => ({ ...p, password: '' }));
            }}
            placeholder={t.loginPasswordPlaceholder}
            autoComplete="current-password"
            error={fieldErrors.password}
            disabled={loading}
            rightSlot={
              <button
                type="button"
                className="field-right-btn"
                style={{ position: 'static', transition: 'color 0.15s ease, background-color 0.15s ease' }}
                onClick={() => setShowPassword((v) => !v)}
                aria-label={showPassword ? t.hidePass : t.showPass}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            }
          />

          <div style={{ paddingTop: '2px' }}>
            <Button
              type="submit"
              loading={loading}
              icon={!loading ? <ArrowRight size={18} className="rtl-flip" /> : null}
            >
              {loading ? t.loginBtnLoading : t.loginBtn}
            </Button>
          </div>
        </form>

        {/* Demo Citizen Credentials Card */}
        <aside
          className="anim-delayed-in"
          style={{
            backgroundColor: 'var(--color-surface)',
            border: '1px solid var(--color-border)',
            borderRadius: 'var(--radius-card)',
            padding: '12px 14px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '3px', minWidth: 0 }}>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '5px',
                fontSize: '12px',
                fontWeight: 700,
                color: 'var(--color-primary)',
              }}
            >
              <Lock size={13} aria-hidden="true" />
              <span>{t.loginDemoTitle}</span>
            </div>
            <div
              className="ltr-num"
              style={{
                fontSize: '12px',
                lineHeight: '17px',
                color: 'var(--color-text-muted)',
                wordBreak: 'break-word',
                textAlign: isUrdu ? 'right' : 'left',
              }}
            >
              <span>citizen@raqeeb.demo</span> · <strong>Raqeeb@123</strong>
            </div>
          </div>

          <button
            type="button"
            className="login-autofill-btn"
            onClick={handleFillDemo}
            disabled={loading}
            style={{
              minHeight: '36px',
              padding: '4px 12px',
              borderRadius: '10px',
              border: '1px solid var(--color-primary)',
              backgroundColor: 'var(--color-primary-tint)',
              color: 'var(--color-primary)',
              fontSize: '12px',
              fontWeight: 700,
              display: 'inline-flex',
              alignItems: 'center',
              gap: '5px',
              cursor: 'pointer',
              flexShrink: 0,
            }}
          >
            <Sparkles size={13} aria-hidden="true" />
            <span>{t.loginAutoFill}</span>
          </button>
        </aside>

        <footer
          className="anim-delayed-in"
          style={{
            marginTop: 'auto',
            paddingTop: '6px',
            textAlign: 'center',
            fontSize: '11px',
            lineHeight: isUrdu ? '22px' : '16px',
            color: 'var(--color-text-muted)',
          }}
        >
          {t.loginFooter}
        </footer>
      </div>
    </main>
  );
}
