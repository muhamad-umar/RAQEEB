import { Outlet } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

export default function AuthLayout() {
  const { isUrdu } = useLanguage();
  return (
    <div className="app-viewport">
      <div
        className={`app-shell ${isUrdu ? 'is-urdu' : ''}`}
        dir={isUrdu ? 'rtl' : 'ltr'}
        lang={isUrdu ? 'ur' : 'en'}
      >
        <Outlet />
      </div>
    </div>
  );
}
