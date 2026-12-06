import { ImageOff, MapPin, ServerCrash } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Button from '../components/common/Button';
import PageHeading from '../components/common/PageHeading';
import StateMessage from '../components/common/StateMessage';
import StatusBadge from '../components/common/StatusBadge';
import { useLanguage } from '../context/LanguageContext';
import { fetchComplaintDetails } from '../services/complaintService';
import { formatCoords, formatDateTime } from '../utils/formatters';
import { localizeCategory, localizeComplaint, localizePhotoCaption } from '../utils/i18n';

export default function ComplaintDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isUrdu, t } = useLanguage();

  const [detail, setDetail] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [brokenImages, setBrokenImages] = useState({});

  const loadDetail = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetchComplaintDetails(id);
      setDetail(res);
    } catch (err) {
      setError(err.message || t.errLoadDetail);
    } finally {
      setLoading(false);
    }
  }, [id, t.errLoadDetail]);

  useEffect(() => {
    loadDetail();
  }, [loadDetail]);

  const rawComplaint = detail?.complaint;
  const complaint = localizeComplaint(rawComplaint, isUrdu);
  const beforePhotos = (detail?.photos || []).filter((p) => p.photo_type === 'before');
  const coords = complaint ? formatCoords(complaint.latitude, complaint.longitude) : null;

  return (
    <>
      <main className={`main-content ${complaint ? 'has-double-cta' : ''}`}>
        <PageHeading title={t.detailsPageTitle} backTo="/complaints" />

        {loading ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div className="surface-card" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div className="skeleton-box" style={{ width: '40%', height: '16px' }} />
              <div className="skeleton-box" style={{ width: '75%', height: '22px' }} />
              <div className="skeleton-box" style={{ width: '55%', height: '14px' }} />
            </div>
            <div className="surface-card" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div className="skeleton-box" style={{ width: '100%', height: '64px' }} />
              <div className="skeleton-box" style={{ width: '100%', height: '140px' }} />
            </div>
          </div>
        ) : error || !complaint ? (
          <StateMessage
            icon={<ServerCrash size={40} />}
            title={t.errLoadDetail}
            message={error || t.notFoundComplaint}
            actionLabel={t.tryAgain}
            actionVariant="secondary"
            onAction={loadDetail}
          />
        ) : (
          <>
            {/* Overview Card */}
            <section className="surface-card" style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
                <span className="ltr-num" style={{ fontSize: '12px', fontWeight: 700, color: 'var(--color-text-muted)' }}>
                  {complaint.complaint_number}
                </span>
                <StatusBadge status={complaint.status} />
              </div>
              <h2
                style={{
                  margin: 0,
                  fontSize: '18px',
                  lineHeight: isUrdu ? '32px' : '23px',
                  fontWeight: 700,
                  color: 'var(--color-text)',
                }}
              >
                {complaint.title}
              </h2>
              <div
                style={{
                  fontSize: '13px',
                  lineHeight: isUrdu ? '24px' : '18px',
                  fontWeight: 600,
                  color: 'var(--color-primary)',
                }}
              >
                {localizeCategory(complaint.category, isUrdu)}
              </div>
              <div style={{ fontSize: '12px', color: 'var(--color-text-muted)', lineHeight: isUrdu ? '22px' : '17px' }}>
                {t.submittedPrefix}{' '}
                <span className={isUrdu ? '' : 'ltr-num'}>{formatDateTime(complaint.created_at, isUrdu)}</span>
              </div>
            </section>

            {/* Reported Issue Card */}
            <section className="surface-card" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <span style={{ fontSize: '12px', fontWeight: 700, color: 'var(--color-text-muted)' }}>
                {t.reportedLocation}
              </span>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                <MapPin size={18} style={{ color: 'var(--color-primary)', flexShrink: 0, marginTop: '4px' }} />
                <div>
                  <div
                    style={{
                      fontSize: '13px',
                      lineHeight: isUrdu ? '25px' : '18px',
                      fontWeight: 700,
                      color: 'var(--color-text)',
                    }}
                  >
                    {complaint.address}
                  </div>
                  {complaint.landmark && (
                    <div
                      style={{
                        fontSize: '12px',
                        lineHeight: isUrdu ? '22px' : '17px',
                        color: 'var(--color-text-muted)',
                        marginTop: '2px',
                      }}
                    >
                      {complaint.landmark}
                    </div>
                  )}
                  {coords && (
                    <div style={{ fontSize: '11px', color: 'var(--color-text-muted)', marginTop: '2px' }}>
                      {t.gpsLabel}: <span className="ltr-num">{coords}</span>
                    </div>
                  )}
                </div>
              </div>

              <span style={{ fontSize: '12px', fontWeight: 700, color: 'var(--color-text-muted)', marginTop: '4px' }}>
                {t.descriptionLabel}
              </span>
              <p
                style={{
                  margin: 0,
                  fontSize: '13px',
                  lineHeight: isUrdu ? '26px' : '19px',
                  color: 'var(--color-text)',
                }}
              >
                {complaint.description}
              </p>

              {/* Photos */}
              <span style={{ fontSize: '12px', fontWeight: 700, color: 'var(--color-text-muted)', marginTop: '4px' }}>
                {t.submittedPhotosLabel}
              </span>
              {beforePhotos.length === 0 ? (
                <div
                  style={{
                    backgroundColor: 'var(--color-primary-tint-soft)',
                    borderRadius: '10px',
                    padding: '14px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    color: 'var(--color-text-muted)',
                    fontSize: '12px',
                    lineHeight: isUrdu ? '24px' : '17px',
                  }}
                >
                  <ImageOff size={20} />
                  <span>{t.noAttachedPhotos}</span>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {beforePhotos.map((photo) => {
                    const isBroken = brokenImages[photo.id] || !photo.signedUrl;
                    const cap = localizePhotoCaption(photo.caption, isUrdu);
                    return isBroken ? (
                      <div
                        key={photo.id}
                        style={{
                          backgroundColor: 'var(--color-primary-tint)',
                          borderRadius: '10px',
                          padding: '14px',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '10px',
                          color: 'var(--color-text-muted)',
                          fontSize: '12px',
                        }}
                      >
                        <ImageOff size={22} color="#0B5D4B" />
                        <span>{cap || t.photoLoadFail}</span>
                      </div>
                    ) : (
                      <figure
                        key={photo.id}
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
                          alt={cap || complaint.title}
                          onError={() =>
                            setBrokenImages((prev) => ({ ...prev, [photo.id]: true }))
                          }
                          style={{ width: '100%', maxHeight: '220px', objectFit: 'cover' }}
                        />
                        {cap && (
                          <figcaption
                            style={{
                              padding: '8px 10px',
                              fontSize: '11px',
                              lineHeight: isUrdu ? '22px' : '16px',
                              color: 'var(--color-text-muted)',
                              fontWeight: 600,
                            }}
                          >
                            {cap}
                          </figcaption>
                        )}
                      </figure>
                    );
                  })}
                </div>
              )}
            </section>
          </>
        )}
      </main>

      {complaint && (
        <div className="sticky-action-bar">
          <Button onClick={() => navigate(`/complaints/${complaint.id}/timeline`)}>
            {t.viewTimelineBtn}
          </Button>
          <Button
            variant={complaint.status === 'Resolved' ? 'primary' : 'secondary'}
            onClick={() => navigate(`/complaints/${complaint.id}/evidence`)}
          >
            {t.viewBeforeAfterBtn}
          </Button>
        </div>
      )}
    </>
  );
}
