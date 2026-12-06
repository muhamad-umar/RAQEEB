import { Image as ImageIcon, TriangleAlert } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/common/Button';
import PageHeading from '../components/common/PageHeading';
import { useLanguage } from '../context/LanguageContext';
import { useReportDraft } from '../context/ReportDraftContext';
import { createComplaint } from '../services/complaintService';
import { cleanupComplaintUploads, uploadComplaintPhotos } from '../services/storageService';
import { formatCoords } from '../utils/formatters';
import { localizeAddressDefault, localizeCategory } from '../utils/i18n';

export default function ReviewComplaint() {
  const navigate = useNavigate();
  const { isUrdu, t } = useLanguage();
  const { draft } = useReportDraft();

  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const submittedRef = useRef(false);

  useEffect(() => {
    if (!draft.category && !submittedRef.current) {
      navigate('/report', { replace: true });
    }
  }, [draft.category, navigate]);

  if (!draft.category) return null;

  const coords = formatCoords(draft.location.latitude, draft.location.longitude);

  async function handleSubmit() {
    setSubmitError('');

    if (!draft.category || draft.title.trim().length < 3 || draft.description.trim().length < 10) {
      setSubmitError(t.reviewErrMissing);
      return;
    }
    if (!draft.location.address.trim() || draft.location.address.trim().length < 3) {
      setSubmitError(t.reviewErrAddress);
      return;
    }

    setSubmitting(true);
    let uploadedResult = { complaintId: null, uploadedPhotos: [] };

    try {
      if (draft.photos.length > 0) {
        uploadedResult = await uploadComplaintPhotos(draft.photos, draft.title.trim());
      }

      const payload = {
        complaintId: uploadedResult.complaintId || undefined,
        category: draft.category,
        title: draft.title.trim(),
        description: draft.description.trim(),
        address: draft.location.address.trim(),
        landmark: draft.landmark.trim() || null,
        latitude: draft.location.latitude,
        longitude: draft.location.longitude,
        uploadedPhotos: uploadedResult.uploadedPhotos,
      };

      const { complaint } = await createComplaint(payload);
      try {
        sessionStorage.setItem('raqeeb_last_submitted', JSON.stringify(complaint));
      } catch {
        // ignore storage error
      }
      submittedRef.current = true;
      navigate('/report/success', { state: { complaint }, replace: true });
    } catch (err) {
      if (uploadedResult.uploadedPhotos.length > 0) {
        try {
          await cleanupComplaintUploads(
            uploadedResult.uploadedPhotos.map((p) => p.storage_path),
          );
        } catch {
          // best-effort cleanup
        }
      }
      setSubmitError(err.message || t.reviewErrFail);
      setSubmitting(false);
    }
  }

  return (
    <>
      <main className="main-content has-sticky-cta">
        <PageHeading title={t.reviewHeading} backTo="/report/location" />

        <p className="step-kicker">{t.step4Kicker}</p>
        <p className="screen-subtitle">{t.reviewPrompt}</p>

        {submitError && (
          <div
            role="alert"
            style={{
              backgroundColor: 'var(--color-error-bg)',
              border: '1px solid var(--color-error)',
              borderRadius: 'var(--radius-card)',
              padding: '12px',
              display: 'flex',
              alignItems: 'flex-start',
              gap: '8px',
              fontSize: '12px',
              lineHeight: isUrdu ? '24px' : '17px',
              fontWeight: 600,
              color: 'var(--color-error)',
            }}
          >
            <TriangleAlert size={16} style={{ flexShrink: 0, marginTop: '3px' }} />
            <span>{submitError}</span>
          </div>
        )}

        <section className="surface-card" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {/* Category */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span style={{ fontSize: '12px', fontWeight: 700, color: 'var(--color-text-muted)' }}>
                {t.reviewCategory}
              </span>
              <button
                type="button"
                className="btn btn-text"
                onClick={() => navigate('/report')}
                disabled={submitting}
              >
                {t.edit}
              </button>
            </div>
            <div style={{ fontSize: '13px', fontWeight: 700, color: 'var(--color-text)', lineHeight: isUrdu ? '26px' : '18px' }}>
              {localizeCategory(draft.category, isUrdu)}
            </div>
          </div>

          <hr style={{ border: 'none', borderTop: '1px solid var(--color-border)', margin: 0 }} />

          {/* Title & Description */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span style={{ fontSize: '12px', fontWeight: 700, color: 'var(--color-text-muted)' }}>
                {t.reviewTitleDesc}
              </span>
              <button
                type="button"
                className="btn btn-text"
                onClick={() => navigate('/report/details')}
                disabled={submitting}
              >
                {t.edit}
              </button>
            </div>
            <div style={{ fontSize: '14px', fontWeight: 700, color: 'var(--color-text)', marginBottom: '4px', lineHeight: isUrdu ? '26px' : '20px' }}>
              {draft.title}
            </div>
            <div style={{ fontSize: '13px', lineHeight: isUrdu ? '26px' : '18px', color: 'var(--color-text)' }}>
              {draft.description}
            </div>
          </div>

          {/* Photos */}
          {draft.photos.length > 0 ? (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '8px' }}>
              {draft.photos.map((photo) => (
                <div
                  key={photo.id}
                  style={{
                    borderRadius: '10px',
                    overflow: 'hidden',
                    border: '1px solid var(--color-border)',
                    backgroundColor: 'var(--color-primary-tint)',
                  }}
                >
                  <img
                    src={photo.previewUrl}
                    alt={photo.name}
                    style={{ width: '100%', height: '84px', objectFit: 'cover' }}
                  />
                </div>
              ))}
            </div>
          ) : (
            <div
              style={{
                backgroundColor: 'var(--color-primary-tint-soft)',
                borderRadius: '10px',
                padding: '12px',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                color: 'var(--color-text-muted)',
                fontSize: '12px',
                lineHeight: isUrdu ? '24px' : '17px',
              }}
            >
              <ImageIcon size={22} color="#0B5D4B" />
              <span>{t.reviewNoPhoto}</span>
            </div>
          )}

          <hr style={{ border: 'none', borderTop: '1px solid var(--color-border)', margin: 0 }} />

          {/* Location */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span style={{ fontSize: '12px', fontWeight: 700, color: 'var(--color-text-muted)' }}>
                {t.reviewLocation}
              </span>
              <button
                type="button"
                className="btn btn-text"
                onClick={() => navigate('/report/location')}
                disabled={submitting}
              >
                {t.edit}
              </button>
            </div>
            <div style={{ fontSize: '13px', lineHeight: isUrdu ? '26px' : '18px', color: 'var(--color-text)', fontWeight: 600 }}>
              {localizeAddressDefault(draft.location.address, isUrdu)}
            </div>
            {draft.landmark && (
              <div style={{ fontSize: '12px', color: 'var(--color-text-muted)', marginTop: '2px', lineHeight: isUrdu ? '22px' : '17px' }}>
                {t.reviewLandmarkPrefix} {draft.landmark}
              </div>
            )}
            {coords && (
              <div style={{ fontSize: '11px', color: 'var(--color-text-muted)', marginTop: '2px', lineHeight: isUrdu ? '22px' : '16px' }}>
                {t.reviewCoordsPrefix} <span className="ltr-num">{coords}</span>
              </div>
            )}
          </div>
        </section>
      </main>

      <div className="sticky-action-bar">
        <Button loading={submitting} onClick={handleSubmit}>
          {submitting ? t.submittingComplaintBtn : t.submitComplaintBtn}
        </Button>
      </div>
    </>
  );
}
