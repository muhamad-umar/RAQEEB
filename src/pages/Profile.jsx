import {
  Bell,
  CheckCircle2,
  ChevronRight,
  Languages,
  LogOut,
} from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/common/Button';
import ModalDialog from '../components/common/ModalDialog';
import PageHeading from '../components/common/PageHeading';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';

export default function Profile() {
  const navigate = useNavigate();
  const { session, logout } = useAuth();
  const { language, isUrdu, t, setLanguage } = useLanguage();

  const [showLanguagePicker, setShowLanguagePicker] = useState(false);
  const [draftLang, setDraftLang] = useState(language);
  const [langSavedMsg, setLangSavedMsg] = useState('');
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  async function handleSaveLanguage() {
    await setLanguage(draftLang, true);
    setShowLanguagePicker(false);
    setLangSavedMsg(draftLang === 'ur' ? 'ur' : 'en');
  }

  function handleConfirmLogout() {
    setShowLogoutModal(false);
    logout();
    navigate('/login', { replace: true });
  }

  if (showLanguagePicker) {
    return (
      <main className="main-content">
        <PageHeading
          title={t.languageTitle}
          onBack={() => {
            setDraftLang(language);
            setShowLanguagePicker(false);
          }}
        />
        <p className="screen-subtitle">{t.languagePrompt}</p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <button
            type="button"
            onClick={() => setDraftLang('en')}
            style={{
              width: '100%',
              backgroundColor:
                draftLang === 'en' ? 'var(--color-primary-tint)' : 'var(--color-surface)',
              border:
                draftLang === 'en'
                  ? '1.5px solid var(--color-primary)'
                  : '1px solid var(--color-border)',
              borderRadius: 'var(--radius-card)',
              padding: '16px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              cursor: 'pointer',
            }}
          >
            <span
              className="ltr-num"
              style={{ fontSize: '16px', fontWeight: 700, color: 'var(--color-primary)' }}
            >
              English
            </span>
            {draftLang === 'en' ? (
              <CheckCircle2 size={22} color="#0B5D4B" />
            ) : (
              <ChevronRight size={22} className="rtl-flip" color="#475B56" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setDraftLang('ur')}
            style={{
              width: '100%',
              backgroundColor:
                draftLang === 'ur' ? 'var(--color-primary-tint)' : 'var(--color-surface)',
              border:
                draftLang === 'ur'
                  ? '1.5px solid var(--color-primary)'
                  : '1px solid var(--color-border)',
              borderRadius: 'var(--radius-card)',
              padding: '16px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              cursor: 'pointer',
            }}
          >
            <span
              className="urdu-text--compact"
              dir="rtl"
              lang="ur"
              style={{ fontSize: '16px', fontWeight: 700, color: 'var(--color-primary)' }}
            >
              اردو
            </span>
            {draftLang === 'ur' ? (
              <CheckCircle2 size={22} color="#0B5D4B" />
            ) : (
              <ChevronRight size={22} className="rtl-flip" color="#475B56" />
            )}
          </button>
        </div>

        <p
          style={{
            margin: 0,
            fontSize: '13px',
            lineHeight: isUrdu ? '26px' : '18px',
            fontWeight: 700,
            color: 'var(--color-primary)',
          }}
        >
          {draftLang === 'ur' ? (
            <>
              <span className="urdu-text--compact" dir="rtl" lang="ur">اردو</span>{' '}
              {isUrdu ? 'منتخب ہے۔' : '(Urdu) is selected.'}
            </>
          ) : (
            t.englishSelected
          )}
        </p>

        <Button onClick={handleSaveLanguage}>{t.saveLanguageBtn}</Button>
      </main>
    );
  }

  return (
    <>
      <main className="main-content" style={{ gap: '16px' }}>
        <PageHeading title={t.profileTitle} backTo="/" />

        <section
          className="surface-card"
          style={{
            padding: '24px 14px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '8px',
            textAlign: 'center',
          }}
        >
          <div
            className="ltr-num"
            style={{
              width: '62px',
              height: '62px',
              borderRadius: '999px',
              backgroundColor: 'var(--color-primary-tint)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '22px',
              fontWeight: 700,
              color: 'var(--color-primary)',
            }}
          >
            {session?.initials || 'MU'}
          </div>
          <h2 style={{ margin: 0, fontSize: '20px', lineHeight: isUrdu ? '34px' : '25px', fontWeight: 700, color: 'var(--color-text)' }}>
            {isUrdu ? 'محمد عمر' : session?.fullName || 'Muhammad Umar'}
          </h2>
          <div className="ltr-num" style={{ fontSize: '13px', fontWeight: 600, color: 'var(--color-primary)' }}>
            {session?.email || 'citizen@raqeeb.demo'}
          </div>
          <div className="ltr-num" style={{ fontSize: '13px', color: 'var(--color-text-muted)' }}>
            {session?.phoneMasked || '+92 3XX •••• 123'}
          </div>
          <div style={{ fontSize: '11px', color: 'var(--color-text-muted)', lineHeight: isUrdu ? '22px' : '16px' }}>
            {t.demoProfileCaption}
          </div>
        </section>

        {langSavedMsg && (
          <div
            style={{
              backgroundColor: 'var(--color-primary-tint)',
              borderRadius: 'var(--radius-card)',
              padding: '10px 12px',
              fontSize: '12px',
              lineHeight: isUrdu ? '24px' : '17px',
              fontWeight: 600,
              color: 'var(--color-primary)',
            }}
          >
            {langSavedMsg === 'ur' ? t.langUpdatedUr : t.langUpdatedEn}
          </div>
        )}

        <section className="surface-card" style={{ padding: '8px 10px', display: 'flex', flexDirection: 'column' }}>
          <button
            type="button"
            onClick={() => {
              setDraftLang(language);
              setLangSavedMsg('');
              setShowLanguagePicker(true);
            }}
            style={{
              width: '100%',
              background: 'transparent',
              border: 'none',
              padding: '12px',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              cursor: 'pointer',
              textAlign: isUrdu ? 'right' : 'left',
            }}
          >
            <Languages size={24} color="#0B5D4B" style={{ flexShrink: 0 }} />
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: '14px', fontWeight: 700, color: 'var(--color-text)', lineHeight: isUrdu ? '26px' : '19px' }}>
                {t.languageTitle}
              </div>
              <div style={{ fontSize: '12px', color: 'var(--color-text-muted)', lineHeight: isUrdu ? '24px' : '17px' }}>
                {language === 'ur' ? (
                  <span className="urdu-text--compact" dir="rtl" lang="ur">اردو</span>
                ) : (
                  'English'
                )}
              </div>
            </div>
            <ChevronRight size={20} className="rtl-flip" color="#475B56" />
          </button>

          <hr style={{ border: 'none', borderTop: '1px solid var(--color-border)', margin: '0 12px' }} />

          <button
            type="button"
            onClick={() => navigate('/notifications')}
            style={{
              width: '100%',
              background: 'transparent',
              border: 'none',
              padding: '12px',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              cursor: 'pointer',
              textAlign: isUrdu ? 'right' : 'left',
            }}
          >
            <Bell size={24} color="#0B5D4B" style={{ flexShrink: 0 }} />
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: '14px', fontWeight: 700, color: 'var(--color-text)', lineHeight: isUrdu ? '26px' : '19px' }}>
                {t.notificationsTitle}
              </div>
              <div style={{ fontSize: '12px', color: 'var(--color-text-muted)', lineHeight: isUrdu ? '24px' : '17px' }}>
                {t.notifSubtitle}
              </div>
            </div>
            <ChevronRight size={20} className="rtl-flip" color="#475B56" />
          </button>
        </section>

        <p className="field-helper-text" style={{ margin: 0 }}>
          {t.langPrefHelper}
        </p>

        <Button
          variant="danger"
          icon={<LogOut size={18} className="rtl-flip" />}
          onClick={() => setShowLogoutModal(true)}
        >
          {t.logoutBtn}
        </Button>
      </main>

      <ModalDialog
        open={showLogoutModal}
        dangerIcon
        icon={<LogOut size={30} className="rtl-flip" />}
        title={t.logoutModalTitle}
        message={t.logoutModalMsg}
        onClose={() => setShowLogoutModal(false)}
        actions={[
          {
            label: t.logoutBtn,
            variant: 'danger',
            onClick: handleConfirmLogout,
          },
          {
            label: t.cancel,
            variant: 'secondary',
            onClick: () => setShowLogoutModal(false),
          },
        ]}
      />
    </>
  );
}
