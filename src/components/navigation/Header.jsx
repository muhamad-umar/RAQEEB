import { Globe } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';

export default function Header() {
  const navigate = useNavigate();
  const { isUrdu, toggleLanguage, t } = useLanguage();

  return (
    <header className="raqeeb-header">
      <button
        type="button"
        className="raqeeb-brand-btn"
        onClick={() => navigate('/')}
        aria-label={t.homeLogoLabel}
      >
        <img
          src="/assets/logo/raqeeb-header-logo.png"
          alt={t.brandAlt}
          className="raqeeb-brand-logo"
        />
      </button>

      <button
        type="button"
        className="lang-pill-btn"
        onClick={toggleLanguage}
        aria-label={isUrdu ? 'Switch language to English' : 'Switch language to Urdu'}
      >
        <Globe size={14} strokeWidth={2} aria-hidden="true" />
        {isUrdu ? (
          <span style={{ fontWeight: 600 }}>EN</span>
        ) : (
          <span
            className="urdu-text--compact"
            dir="rtl"
            lang="ur"
            style={{ fontSize: '11.5px', fontWeight: 500 }}
          >
            اردو
          </span>
        )}
      </button>
    </header>
  );
}
