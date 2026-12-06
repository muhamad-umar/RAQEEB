import { TriangleAlert } from 'lucide-react';

export default function InputField({
  id,
  label,
  value,
  onChange,
  placeholder,
  type = 'text',
  multiline = false,
  rows = 3,
  error = '',
  helper = '',
  disabled = false,
  rightSlot = null,
  autoComplete,
  maxLength,
}) {
  const inputId = id || label?.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  const controlCls = `field-control ${error ? 'is-error' : ''} ${rightSlot ? 'has-right-slot' : ''}`.trim();

  return (
    <div className="field-group">
      {label && (
        <label htmlFor={inputId} className="field-label">
          {label}
        </label>
      )}

      <div className="field-control-wrap">
        {multiline ? (
          <textarea
            id={inputId}
            className={controlCls}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            rows={rows}
            disabled={disabled}
            maxLength={maxLength}
            aria-invalid={Boolean(error)}
          />
        ) : (
          <input
            id={inputId}
            type={type}
            className={controlCls}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            disabled={disabled}
            autoComplete={autoComplete}
            maxLength={maxLength}
            aria-invalid={Boolean(error)}
          />
        )}
        {rightSlot && (
          <div style={{ position: 'absolute', insetInlineEnd: 6 }}>{rightSlot}</div>
        )}
      </div>

      {error ? (
        <div className="field-error-text" role="alert">
          <TriangleAlert size={14} strokeWidth={2.2} aria-hidden="true" />
          <span>{error}</span>
        </div>
      ) : helper ? (
        <div className="field-helper-text">{helper}</div>
      ) : null}
    </div>
  );
}
