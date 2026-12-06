import { Bell, CirclePlus, ClipboardList, House, User } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';

export function getActiveTabIndex(pathname) {
  if (pathname === '/') return 0;
  if (pathname.startsWith('/report')) return 1;
  if (pathname.startsWith('/complaints')) return 2;
  if (pathname.startsWith('/notifications')) return 3;
  if (pathname.startsWith('/profile')) return 4;
  return 0;
}

export default function BottomNav() {
  const location = useLocation();
  const navigate = useNavigate();
  const { unreadCount, isUrdu, t } = useLanguage();

  const activeIndex = getActiveTabIndex(location.pathname);

  const items = [
    { key: 'home', label: t.navHome, to: '/', active: activeIndex === 0, Icon: House },
    { key: 'report', label: t.navReport, to: '/report', active: activeIndex === 1, Icon: CirclePlus },
    { key: 'complaints', label: t.navComplaints, to: '/complaints', active: activeIndex === 2, Icon: ClipboardList },
    {
      key: 'notifications',
      label: t.navNotifications,
      to: '/notifications',
      active: activeIndex === 3,
      Icon: Bell,
      badge: unreadCount > 0,
    },
    { key: 'profile', label: t.navProfile, to: '/profile', active: activeIndex === 4, Icon: User },
  ];

  return (
    <nav className="bottom-nav" aria-label={t.mainNavLabel}>
      <div
        className="bottom-nav-slider"
        style={{ transform: `translateX(${isUrdu ? '-' : ''}${activeIndex * 100}%)` }}
        aria-hidden="true"
      >
        <span className="bottom-nav-indicator" />
      </div>

      {items.map(({ key, label, to, active, Icon, badge }) => (
        <button
          key={key}
          type="button"
          className={`bottom-nav-item ${active ? 'active' : ''}`}
          onClick={() => navigate(to)}
          aria-current={active ? 'page' : undefined}
        >
          <span className="bottom-nav-icon-wrap">
            <Icon size={24} strokeWidth={active ? 2.2 : 1.9} aria-hidden="true" />
            {badge && <span className="unread-nav-dot" aria-label={t.unreadNavLabel} />}
          </span>
          <span
            className={`bottom-nav-label ${isUrdu ? 'urdu-text--compact' : ''}`}
            dir={isUrdu ? 'rtl' : 'ltr'}
            lang={isUrdu ? 'ur' : 'en'}
          >
            {label}
          </span>
        </button>
      ))}
    </nav>
  );
}
