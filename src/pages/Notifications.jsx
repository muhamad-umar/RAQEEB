import { BellOff, ServerCrash } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import NotificationCard from '../components/cards/NotificationCard';
import PageHeading from '../components/common/PageHeading';
import StateMessage from '../components/common/StateMessage';
import { useLanguage } from '../context/LanguageContext';
import {
  fetchNotifications,
  markAllNotificationsRead,
  markNotificationRead,
} from '../services/complaintService';

export default function Notifications() {
  const navigate = useNavigate();
  const { isUrdu, t, setUnreadCount } = useLanguage();

  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [markingAll, setMarkingAll] = useState(false);

  const loadNotifications = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetchNotifications();
      const list = res.notifications || [];
      setNotifications(list);
      setUnreadCount(list.filter((n) => !n.is_read).length);
    } catch (err) {
      setError(err.message || t.errLoadNotif);
    } finally {
      setLoading(false);
    }
  }, [setUnreadCount, t.errLoadNotif]);

  useEffect(() => {
    loadNotifications();
  }, [loadNotifications]);

  const unreadTotal = notifications.filter((n) => !n.is_read).length;

  async function handleNotificationClick(item) {
    if (!item.is_read) {
      setNotifications((prev) => {
        const next = prev.map((n) => (n.id === item.id ? { ...n, is_read: true } : n));
        setUnreadCount(next.filter((n) => !n.is_read).length);
        return next;
      });
      try {
        await markNotificationRead(item.id);
      } catch {
        // ignore
      }
    }
    if (item.complaint_id) {
      navigate(`/complaints/${item.complaint_id}`);
    }
  }

  async function handleMarkAllRead() {
    if (unreadTotal === 0 || markingAll) return;
    setMarkingAll(true);
    try {
      await markAllNotificationsRead();
      setNotifications((prev) => prev.map((n) => ({ ...n, is_read: true })));
      setUnreadCount(0);
    } catch (err) {
      setError(err.message || t.errLoadNotif);
    } finally {
      setMarkingAll(false);
    }
  }

  return (
    <main className="main-content">
      <PageHeading title={t.notificationsTitle} backTo="/" />

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '8px',
        }}
      >
        <span style={{ fontSize: '12px', color: 'var(--color-text-muted)', lineHeight: isUrdu ? '22px' : '17px' }}>
          {unreadTotal > 0 ? (
            <>
              <span className="ltr-num">{unreadTotal}</span>{' '}
              {unreadTotal === 1 ? t.unreadSingular : t.unreadPlural}
            </>
          ) : (
            t.allCaughtUp
          )}
        </span>

        {unreadTotal > 0 && (
          <button
            type="button"
            className="btn btn-text"
            onClick={handleMarkAllRead}
            disabled={markingAll}
          >
            {markingAll ? t.updating : t.markAllRead}
          </button>
        )}
      </div>

      <p
        style={{
          margin: 0,
          fontSize: '11px',
          lineHeight: isUrdu ? '22px' : '16px',
          fontWeight: 700,
          color: 'var(--color-text-muted)',
          letterSpacing: isUrdu ? '0' : '0.03em',
        }}
      >
        {t.recentUpdatesKicker}
      </p>

      {loading ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {[1, 2, 3].map((i) => (
            <div key={i} className="surface-card" style={{ height: '84px', display: 'flex', gap: '10px' }}>
              <div className="skeleton-box" style={{ width: '24px', height: '24px', borderRadius: '999px' }} />
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <div className="skeleton-box" style={{ width: '55%', height: '14px' }} />
                <div className="skeleton-box" style={{ width: '90%', height: '12px' }} />
              </div>
            </div>
          ))}
        </div>
      ) : error ? (
        <StateMessage
          icon={<ServerCrash size={40} />}
          title={t.errLoadNotif}
          message={error}
          actionLabel={t.tryAgain}
          actionVariant="secondary"
          onAction={loadNotifications}
        />
      ) : notifications.length === 0 ? (
        <StateMessage
          icon={<BellOff size={40} />}
          title={t.noNotifTitle}
          message={t.noNotifMsg}
        />
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {notifications.map((item) => (
            <NotificationCard
              key={item.id}
              notification={item}
              onClick={() => handleNotificationClick(item)}
            />
          ))}
        </div>
      )}
    </main>
  );
}
