import { Image as ImageIcon, ImageOff, ServerCrash } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Button from '../components/common/Button';
import PageHeading from '../components/common/PageHeading';
import StateMessage from '../components/common/StateMessage';
import { useLanguage } from '../context/LanguageContext';
import { fetchComplaintDetails } from '../services/complaintService';
import { formatShortDate } from '../utils/formatters';
import {
  localizeComplaint,
  localizePhotoCaption,
  localizeStatus,
} from '../utils/i18n';

function EvidencePhotoBox({ photo, fallbackCaption }) {
  const { isUrdu, t } = useLanguage();
  const [broken, setBroken] = useState(false);
  const cap = localizePhotoCaption(photo?.caption, isUrdu) || fallbackCaption;

  if (!photo || broken || !photo.signedUrl) {
    return (
      <div
        style={{
          backgroundColor: 'var(--color-primary-tint)',
          borderRadius: '10px',
          padding: '16px',
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          color: 'var(--color-primary)',
        }}
      >
        <ImageOff size={28} style={{ flexShrink: 0 }} />
        <div>
          <div style={{ fontSize: '13px', fontWeight: 700, lineHeight: isUrdu ? '24px' : '18px' }}>
            {cap}
          </div>
          <div style={{ fontSize: '11px', color: 'var(--color-text-muted)', lineHeight: isUrdu ? '22px' : '16px' }}>
            {t.noStagePhoto}
          </div>
        </div>
      </div>
    );
  }

  return (
    <figure
      style={{
        margin: 0,
        borderRadius: '10px',
        overflow: 'hidden',
        border: '1px solid var(--color-border)',
        backgroundColor: 'var(--color-primary-tint-soft)',
      }}
    >
      <img
        src={photo.signedUrl}
        alt={cap}
        onError={() => setBroken(true)}
        style={{ width: '100%', maxHeight: '210px', objectFit: 'cover' }}
      />
      {cap && (
        <figcaption
          style={{
            padding: '8px 10px',
            fontSize: '12px',
            lineHeight: isUrdu ? '22px' : '17px',
            fontWeight: 600,
            color: 'var(--color-text-muted)',
          }}
        >
          {cap}
        </figcaption>
      )}
    </figure>
  );
}

export default function Evidence() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isUrdu, t } = useLanguage();

  const [detail, setDetail] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadEvidence = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetchComplaintDetails(id);
      setDetail(res);
    } catch (err) {
      setError(err.message || t.errLoadEvidence);
    } finally {
      setLoading(false);
    }
  }, [id, t.errLoadEvidence]);

  useEffect(() => {
    loadEvidence();
  }, [loadEvidence]);

  const complaint = localizeComplaint(detail?.complaint, isUrdu);
  const photos = detail?.photos || [];
  const beforePhoto = photos.find((p) => p.photo_type === 'before');
  const afterPhoto = photos.find((p) => p.photo_type === 'after');
  const isResolved = complaint?.status === 'Resolved';

  return (
    <main className="main-content">
      <PageHeading title={t.evidenceTitle} backTo={`/complaints/${id}`} />

      {loading ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div className="skeleton-box" style={{ width: '65%', height: '48px' }} />
          <div className="surface-card">
            <div className="skeleton-box" style={{ width: '100%', height: '180px' }} />
          </div>
          <div className="surface-card">
            <div className="skeleton-box" style={{ width: '100%', height: '180px' }} />
          </div>
        </div>
      ) : error || !complaint ? (
        <StateMessage
          icon={<ServerCrash size={40} />}
          title={t.errLoadEvidence}
          message={error || t.notFoundComplaint}
          actionLabel={t.tryAgain}
          actionVariant="secondary"
          onAction={loadEvidence}
        />
      ) : (
        <>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
            <span
              style={{
                fontSize: '11px',
                lineHeight: isUrdu ? '22px' : '16px',
                fontWeight: 700,
                color: 'var(--color-primary)',
                textTransform: isUrdu ? 'none' : 'uppercase',
              }}
            >
              <span className="ltr-num">{complaint.complaint_number}</span> ·{' '}
              {localizeStatus(complaint.status, isUrdu)}
            </span>
            <h2
              style={{
                margin: 0,
                fontSize: '16px',
                lineHeight: isUrdu ? '28px' : '21px',
                fontWeight: 700,
                color: 'var(--color-text)',
              }}
            >
              {complaint.title}
            </h2>
            <span style={{ fontSize: '12px', color: 'var(--color-text-muted)', lineHeight: isUrdu ? '22px' : '17px' }}>
              {complaint.address}
            </span>
          </div>

          {!isResolved && !afterPhoto ? (
            <>
              {beforePhoto && (
                <section className="surface-card" style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '14px', fontWeight: 700, color: 'var(--color-primary)' }}>
                      {t.beforeLabel}
                    </span>
                    <span className={isUrdu ? '' : 'ltr-num'} style={{ fontSize: '11px', color: 'var(--color-text-muted)' }}>
                      {formatShortDate(complaint.created_at, isUrdu)}
                    </span>
                  </div>
                  <EvidencePhotoBox photo={beforePhoto} fallbackCaption={complaint.title} />
                </section>
              )}

              <StateMessage
                icon={<ImageIcon size={40} />}
                title={t.evidencePendingTitle}
                message={t.evidencePendingMsg}
                actionLabel={t.backToDetailsBtn}
                onAction={() => navigate(`/complaints/${id}`)}
              />
            </>
          ) : (
            <>
              <section className="surface-card" style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '14px', fontWeight: 700, color: 'var(--color-primary)' }}>
                    {t.beforeLabel}
                  </span>
                  <span className={isUrdu ? '' : 'ltr-num'} style={{ fontSize: '11px', color: 'var(--color-text-muted)' }}>
                    {formatShortDate(beforePhoto?.created_at || complaint.created_at, isUrdu)}
                  </span>
                </div>
                <EvidencePhotoBox photo={beforePhoto} fallbackCaption={t.beforeLabel} />
              </section>

              <section className="surface-card" style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '14px', fontWeight: 700, color: 'var(--color-primary)' }}>
                    {t.afterLabel}
                  </span>
                  <span className={isUrdu ? '' : 'ltr-num'} style={{ fontSize: '11px', color: 'var(--color-text-muted)' }}>
                    {formatShortDate(afterPhoto?.created_at || complaint.resolved_at, isUrdu)}
                  </span>
                </div>
                <EvidencePhotoBox photo={afterPhoto} fallbackCaption={t.afterLabel} />
              </section>

              <section
                style={{
                  backgroundColor: 'var(--color-primary-tint)',
                  border: '1px solid var(--color-border)',
                  borderRadius: 'var(--radius-card)',
                  padding: '14px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '6px',
                }}
              >
                <span style={{ fontSize: '12px', fontWeight: 700, color: 'var(--color-primary)' }}>
                  {t.resolutionNoteLabel}
                </span>
                <p style={{ margin: 0, fontSize: '13px', lineHeight: isUrdu ? '26px' : '18px', color: 'var(--color-text)' }}>
                  {complaint.resolution_note || t.defaultResolutionNote}
                </p>
                <span style={{ fontSize: '11px', color: 'var(--color-text-muted)', lineHeight: isUrdu ? '22px' : '16px' }}>
                  {t.resolvedByTeam}{' '}
                  <span className={isUrdu ? '' : 'ltr-num'}>
                    {formatShortDate(complaint.resolved_at || complaint.updated_at, isUrdu)}
                  </span>{' '}
                  · {t.municipalTeam}
                </span>
              </section>

              <Button variant="secondary" onClick={() => navigate(`/complaints/${id}`)}>
                {t.backToDetailsBtn}
              </Button>
            </>
          )}
        </>
      )}
    </main>
  );
}
