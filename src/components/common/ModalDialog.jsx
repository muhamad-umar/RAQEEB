import Button from './Button';

export default function ModalDialog({
  open,
  title,
  message,
  icon = null,
  dangerIcon = false,
  actions = [],
  onClose,
}) {
  if (!open) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="raqeeb-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget && onClose) onClose();
      }}
    >
      <div className="modal-card">
        {icon && (
          <div className={`modal-icon-circle ${dangerIcon ? 'is-danger' : ''}`}>
            {icon}
          </div>
        )}
        <h2 id="raqeeb-modal-title" className="modal-title">
          {title}
        </h2>
        {message && <p className="modal-body">{message}</p>}
        <div className="modal-actions">
          {actions.map((act, idx) => (
            <Button
              key={idx}
              variant={act.variant || 'primary'}
              onClick={act.onClick}
              disabled={act.disabled}
              loading={act.loading}
            >
              {act.label}
            </Button>
          ))}
        </div>
      </div>
    </div>
  );
}
