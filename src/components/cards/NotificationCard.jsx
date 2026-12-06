import { Bell } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { formatDateTime } from '../../utils/formatters';
import { localizeNotification } from '../../utils/i18n';

export default function NotificationCard({ notification, onClick }) {
  const { isUrdu, t } = useLanguage();
  const item = localizeNotification(notification, isUrdu);
  const isUnread = !item.is_read;

  return (
    <button
      type="button"
      onClick={onClick}
      style={{
        width: '100%',
        backgroundColor: isUnread ? 'var(--color-primary-tint)' : 'var(--color-surface)',
        border: '1px solid var(--color-border)',
        borderRadius: 'var(--radius-card)',
        padding: '14px',
        display: 'flex',
        alignItems: 'flex-start',
        gap: '10px',
        cursor: 'pointer',
        textAlign: isUrdu ? 'right' : 'left',
      }}
    >
      <Bell
        size={22}
        strokeWidth={2}
        style={{ color: 'var(--color-primary)', flexShrink: 0, marginTop: '2px' }}
        aria-hidden="true"
      />
      <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: '4px' }}>
        <div
          style={{
            fontSize: '13px',
            lineHeight: isUrdu ? '24px' : '18px',
            fontWeight: 700,
            color: 'var(--color-text)',
          }}
        >
          {item.title}
        </div>
        <div
          style={{
            fontSize: '12px',
            lineHeight: isUrdu ? '24px' : '17px',
            color: 'var(--color-text-muted)',
          }}
        >
          {item.message}
        </div>
        <div
          className={isUrdu ? '' : 'ltr-num'}
          style={{
            fontSize: '11px',
            lineHeight: isUrdu ? '20px' : '15px',
            color: 'var(--color-text-muted)',
            textAlign: isUrdu ? 'right' : 'left',
          }}
        >
          {formatDateTime(item.created_at, isUrdu)}
        </div>
      </div>
      {isUnread && (
        <span
          aria-label={t.unreadLabel}
          style={{
            width: '7px',
            height: '7px',
            borderRadius: '999px',
            backgroundColor: 'var(--color-error)',
            flexShrink: 0,
            marginTop: '6px',
          }}
        />
      )}
    </button>
  );
}
