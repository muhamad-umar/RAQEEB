import { RotateCw } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import Button from './Button';

export default function StateMessage({
  icon,
  title,
  message,
  actionLabel,
  onAction,
  actionVariant = 'primary',
  actionIcon = null,
  compact = false,
}) {
  const { isUrdu } = useLanguage();

  return (
    <div
      className="surface-card"
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
        gap: '12px',
        padding: compact ? '20px 16px' : '32px 20px',
      }}
    >
      {icon && (
        <div style={{ color: 'var(--color-primary)' }} aria-hidden="true">
          {icon}
        </div>
      )}
      <h2
        style={{
          margin: 0,
          fontSize: compact ? '16px' : '20px',
          lineHeight: isUrdu ? (compact ? '30px' : '36px') : compact ? '21px' : '25px',
          fontWeight: 700,
          color: 'var(--color-primary)',
        }}
      >
        {title}
      </h2>
      {message && (
        <p
          style={{
            margin: 0,
            fontSize: compact ? '12px' : '13px',
            lineHeight: isUrdu ? '26px' : '18px',
            color: 'var(--color-text-muted)',
            maxWidth: '280px',
          }}
        >
          {message}
        </p>
      )}
      {actionLabel && onAction && (
        <Button
          variant={actionVariant}
          onClick={onAction}
          icon={actionIcon || (actionVariant === 'secondary' ? <RotateCw size={18} /> : null)}
        >
          {actionLabel}
        </Button>
      )}
    </div>
  );
}
