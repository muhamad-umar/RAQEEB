import { CheckCircle2 } from 'lucide-react';
import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Button from '../components/common/Button';
import { useLanguage } from '../context/LanguageContext';
import { useReportDraft } from '../context/ReportDraftContext';
import { formatDateTime } from '../utils/formatters';

export default function SubmissionSuccess() {
  const navigate = useNavigate();
  const location = useLocation();
  const { isUrdu, t } = useLanguage();
  const { resetDraft } = useReportDraft();

  useEffect(() => {
    resetDraft();
  }, [resetDraft]);

  let complaint = location.state?.complaint || null;
  if (!complaint) {
    try {
      const saved = sessionStorage.getItem('raqeeb_last_submitted');
      if (saved) complaint = JSON.parse(saved);
    } catch {
      // ignore
    }
  }

  return (
    <>
      <main
        className="main-content has-double-cta"
        style={{
          alignItems: 'center',
          textAlign: 'center',
          paddingTop: '44px',
          gap: '18px',
        }}
      >
        <div
          style={{
            backgroundColor: 'var(--color-primary-tint)',
            borderRadius: '999px',
            padding: '20px',
            color: 'var(--color-primary)',
          }}
        >
          <CheckCircle2 size={48} strokeWidth={2} />
        </div>

        <h1
          style={{
            margin: 0,
            fontSize: isUrdu ? '22px' : '24px',
            lineHeight: isUrdu ? '40px' : '29px',
            fontWeight: 700,
            color: 'var(--color-primary)',
          }}
        >
          {t.successTitle}
        </h1>

        <p
          style={{
            margin: 0,
            fontSize: '14px',
            lineHeight: isUrdu ? '28px' : '19px',
            color: 'var(--color-text-muted)',
            maxWidth: '296px',
          }}
        >
          {t.successMsg}
        </p>

        <div
          className="surface-card"
          style={{
            width: '100%',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
            textAlign: 'center',
          }}
        >
          <span
            style={{
              fontSize: '11px',
              lineHeight: isUrdu ? '22px' : '16px',
              fontWeight: 700,
              color: 'var(--color-text-muted)',
              letterSpacing: isUrdu ? '0' : '0.04em',
            }}
          >
            {t.complaintIdLabel}
          </span>
          <span
            className="ltr-num"
            style={{
              fontSize: '20px',
              lineHeight: '25px',
              fontWeight: 700,
              color: 'var(--color-primary)',
            }}
          >
            {complaint?.complaint_number || 'RQ-2026-00126'}
          </span>
          {complaint?.created_at && (
            <span style={{ fontSize: '12px', color: 'var(--color-text-muted)', lineHeight: isUrdu ? '22px' : '17px' }}>
              {t.submittedOn}{' '}
              <span className={isUrdu ? '' : 'ltr-num'}>{formatDateTime(complaint.created_at, isUrdu)}</span>
            </span>
          )}
          <span style={{ fontSize: '12px', color: 'var(--color-text-muted)', lineHeight: isUrdu ? '22px' : '17px' }}>
            {t.keepRefMsg}
          </span>
        </div>
      </main>

      <div className="sticky-action-bar">
        <Button
          onClick={() =>
            navigate(complaint?.id ? `/complaints/${complaint.id}` : '/complaints')
          }
        >
          {t.viewComplaintBtn}
        </Button>
        <Button variant="secondary" onClick={() => navigate('/')}>
          {t.returnHomeBtn}
        </Button>
      </div>
    </>
  );
}
