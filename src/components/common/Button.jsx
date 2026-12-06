import { Loader2 } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export default function Button({
  children,
  variant = 'primary',
  type = 'button',
  loading = false,
  disabled = false,
  icon = null,
  className = '',
  onClick,
  ...rest
}) {
  const { t } = useLanguage();
  const variantClass =
    variant === 'secondary'
      ? 'btn-secondary'
      : variant === 'danger'
        ? 'btn-danger-outline'
        : variant === 'text'
          ? 'btn-text'
          : 'btn-primary';

  return (
    <button
      type={type}
      className={`btn ${variantClass} ${className}`.trim()}
      disabled={disabled || loading}
      onClick={onClick}
      {...rest}
    >
      {loading ? (
        <>
          <Loader2 size={18} className="spin" aria-hidden="true" />
          <span>{typeof children === 'string' ? children : t.pleaseWait}</span>
        </>
      ) : (
        <>
          {icon}
          <span>{children}</span>
        </>
      )}
    </button>
  );
}
