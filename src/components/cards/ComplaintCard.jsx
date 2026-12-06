import { ChevronRight, Clock, MapPin } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { formatShortDate } from '../../utils/formatters';
import { localizeComplaint } from '../../utils/i18n';
import CategoryIcon from '../common/CategoryIcon';
import StatusBadge from '../common/StatusBadge';

export default function ComplaintCard({
  complaint,
  onClick,
  variant = 'list',
}) {
  const { isUrdu, t } = useLanguage();
  const c = localizeComplaint(complaint, isUrdu);

  if (variant === 'home') {
    return (
      <button
        type="button"
        onClick={onClick}
        style={{
          width: '100%',
          minHeight: '94px',
          backgroundColor: 'var(--color-surface)',
          border: '1px solid var(--color-border)',
          borderRadius: 'var(--radius-card)',
          padding: '12px 14px',
          display: 'flex',
          alignItems: 'center',
          gap: '11px',
          cursor: 'pointer',
          textAlign: isUrdu ? 'right' : 'left',
        }}
      >
        <CategoryIcon category={c.category} size={22} tileSize={39} />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div
            style={{
              fontSize: '14px',
              lineHeight: isUrdu ? '26px' : '20px',
              fontWeight: 600,
              color: 'var(--color-text)',
              wordBreak: 'break-word',
            }}
          >
            <span className="ltr-num">{c.complaint_number}</span> · {c.title}
          </div>
          <div
            className="ltr-num"
            style={{
              fontSize: '12px',
              lineHeight: '16px',
              color: 'var(--color-text-subtle)',
              marginTop: '3px',
              textAlign: isUrdu ? 'right' : 'left',
            }}
          >
            {formatShortDate(c.created_at, isUrdu)}
          </div>
        </div>
        <StatusBadge status={c.status} />
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      style={{
        width: '100%',
        backgroundColor: 'var(--color-surface)',
        border: '1px solid var(--color-border)',
        borderRadius: 'var(--radius-card)',
        padding: '12px 14px',
        display: 'flex',
        flexDirection: 'column',
        gap: '10px',
        cursor: 'pointer',
        textAlign: isUrdu ? 'right' : 'left',
      }}
    >
      <div
        style={{
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '8px',
        }}
      >
        <span
          className="ltr-num"
          style={{
            fontSize: '11px',
            lineHeight: '15px',
            color: 'var(--color-text-muted)',
            fontWeight: 600,
          }}
        >
          {c.complaint_number}
        </span>
        <StatusBadge status={c.status} />
      </div>

      <div
        style={{
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
        }}
      >
        {c.thumbnailUrl ? (
          <img
            src={c.thumbnailUrl}
            alt={c.title}
            style={{
              width: '44px',
              height: '44px',
              borderRadius: '10px',
              objectFit: 'cover',
              flexShrink: 0,
              border: '1px solid var(--color-border)',
            }}
          />
        ) : (
          <CategoryIcon category={c.category} size={20} tileSize={44} />
        )}

        <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: '4px' }}>
          <div
            style={{
              fontSize: '15px',
              lineHeight: isUrdu ? '26px' : '20px',
              fontWeight: 700,
              color: 'var(--color-text)',
              wordBreak: 'break-word',
            }}
          >
            {c.title || c.categoryLabel || c.category}
          </div>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
              fontSize: '12px',
              lineHeight: isUrdu ? '22px' : '17px',
              color: 'var(--color-text-muted)',
            }}
          >
            <MapPin size={12} style={{ flexShrink: 0 }} aria-hidden="true" />
            <span
              style={{
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
              }}
            >
              {c.address}
            </span>
          </div>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
              fontSize: '11px',
              lineHeight: isUrdu ? '20px' : '15px',
              color: 'var(--color-text-muted)',
            }}
          >
            <Clock size={12} style={{ flexShrink: 0 }} aria-hidden="true" />
            <span>
              {t.submittedPrefix}{' '}
              <span className={isUrdu ? '' : 'ltr-num'}>{formatShortDate(c.created_at, isUrdu)}</span>
            </span>
          </div>
        </div>

        <ChevronRight
          size={18}
          className="rtl-flip"
          style={{ color: 'var(--color-text-muted)', flexShrink: 0 }}
          aria-hidden="true"
        />
      </div>
    </button>
  );
}
