import { useEffect, useRef, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import BottomNav, { getActiveTabIndex } from '../components/navigation/BottomNav';
import Header from '../components/navigation/Header';
import { useLanguage } from '../context/LanguageContext';

export default function MainLayout() {
  const location = useLocation();
  const { isUrdu } = useLanguage();
  const prevTabRef = useRef(getActiveTabIndex(location.pathname));
  const prevPathRef = useRef(location.pathname);
  const [transitionClass, setTransitionClass] = useState('page-enter-fade');

  useEffect(() => {
    const nextTab = getActiveTabIndex(location.pathname);
    const prevTab = prevTabRef.current;

    if (location.pathname !== prevPathRef.current) {
      if (nextTab > prevTab) {
        setTransitionClass('page-enter-right');
      } else if (nextTab < prevTab) {
        setTransitionClass('page-enter-left');
      } else {
        setTransitionClass('page-enter-fade');
      }
    }

    prevTabRef.current = nextTab;
    prevPathRef.current = location.pathname;
  }, [location.pathname]);

  return (
    <div className="app-viewport">
      <div
        className={`app-shell ${isUrdu ? 'is-urdu' : ''}`}
        dir={isUrdu ? 'rtl' : 'ltr'}
        lang={isUrdu ? 'ur' : 'en'}
      >
        <Header />
        <div key={location.pathname} className={`page-transition-wrap ${transitionClass}`}>
          <Outlet />
        </div>
        <BottomNav />
      </div>
    </div>
  );
}
