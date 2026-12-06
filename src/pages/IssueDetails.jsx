import { Camera, ClipboardList, Image as ImageIcon, TriangleAlert, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/common/Button';
import ModalDialog from '../components/common/ModalDialog';
import PageHeading from '../components/common/PageHeading';
import InputField from '../components/forms/InputField';
import { useLanguage } from '../context/LanguageContext';
import { useReportDraft } from '../context/ReportDraftContext';
import { validateImageFile } from '../services/storageService';
import { localizeCategory } from '../utils/i18n';

export default function IssueDetails() {
  const navigate = useNavigate();
  const { isUrdu, t } = useLanguage();
  const { draft, updateDraft, addPhotos, removePhoto } = useReportDraft();

  const [errors, setErrors] = useState({ title: '', description: '', photo: '' });
  const [showPhotoModal, setShowPhotoModal] = useState(false);

  const cameraInputRef = useRef(null);
  const galleryInputRef = useRef(null);

  useEffect(() => {
    if (!draft.category) {
      navigate('/report', { replace: true });
    }
  }, [draft.category, navigate]);

  if (!draft.category) return null;

  function handleFileChange(e) {
    const selectedFiles = Array.from(e.target.files || []);
    e.target.value = '';
    setShowPhotoModal(false);

    if (selectedFiles.length === 0) return;

    const remaining = 4 - draft.photos.length;
    if (remaining <= 0) {
      setErrors((p) => ({ ...p, photo: t.errPhotoMax }));
      return;
    }

    const validItems = [];
    for (const file of selectedFiles.slice(0, remaining)) {
      const errMsg = validateImageFile(file, isUrdu);
      if (errMsg) {
        setErrors((p) => ({ ...p, photo: errMsg }));
        return;
      }
      validItems.push({
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        file,
        previewUrl: URL.createObjectURL(file),
        name: file.name,
        size: file.size,
      });
    }

    setErrors((p) => ({ ...p, photo: '' }));
    addPhotos(validItems);
  }

  function handleContinue() {
    const nextErrors = { title: '', description: '', photo: '' };
    const titleVal = draft.title.trim();
    const descVal = draft.description.trim();

    if (!titleVal) {
      nextErrors.title = t.errTitleReq;
    } else if (titleVal.length < 3) {
      nextErrors.title = t.errTitleMin;
    }

    if (!descVal) {
      nextErrors.description = t.errDescReq;
    } else if (descVal.length < 10) {
      nextErrors.description = t.errDescMin;
    }

    setErrors(nextErrors);
    if (nextErrors.title || nextErrors.description) return;

    navigate('/report/location');
  }

  return (
    <>
      <main className="main-content has-sticky-cta">
        <PageHeading title={t.detailsHeading} backTo="/report" />

        <p className="step-kicker">{t.step2Kicker}</p>

        {/* Selected Category Pill */}
        <div
          style={{
            backgroundColor: 'var(--color-primary-tint)',
            borderRadius: 'var(--radius-card)',
            padding: '12px',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            color: 'var(--color-primary)',
            fontSize: '13px',
            lineHeight: isUrdu ? '26px' : '18px',
            fontWeight: 700,
          }}
        >
          <ClipboardList size={20} strokeWidth={2} style={{ flexShrink: 0 }} />
          <span>{localizeCategory(draft.category, isUrdu)}</span>
        </div>

        <InputField
          id="issue-title"
          label={t.issueTitleLabel}
          value={draft.title}
          onChange={(e) => {
            updateDraft({ title: e.target.value });
            if (errors.title) setErrors((p) => ({ ...p, title: '' }));
          }}
          placeholder={t.issueTitlePlaceholder}
          maxLength={140}
          error={errors.title}
        />

        <InputField
          id="issue-description"
          label={t.issueDescLabel}
          multiline
          rows={4}
          value={draft.description}
          onChange={(e) => {
            updateDraft({ description: e.target.value });
            if (errors.description) setErrors((p) => ({ ...p, description: '' }));
          }}
          placeholder={t.issueDescPlaceholder}
          maxLength={2000}
          error={errors.description}
        />

        {/* Add Photos Section */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <span className="field-label">{t.addPhotosLabel}</span>

          {draft.photos.length < 4 && (
            <button
              type="button"
              onClick={() => setShowPhotoModal(true)}
              style={{
                width: '100%',
                backgroundColor: 'var(--color-surface)',
                border: '1.5px dashed var(--color-border-strong)',
                borderRadius: 'var(--radius-card)',
                padding: '16px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '8px',
                cursor: 'pointer',
                color: 'var(--color-primary)',
              }}
            >
              <Camera size={28} strokeWidth={1.9} />
              <span
                style={{
                  fontSize: '12px',
                  lineHeight: isUrdu ? '24px' : '17px',
                  fontWeight: 700,
                }}
              >
                {t.addPhotoCta}
              </span>
            </button>
          )}

          {errors.photo && (
            <div className="field-error-text" role="alert">
              <TriangleAlert size={14} strokeWidth={2.2} />
              <span>{errors.photo}</span>
            </div>
          )}

          {draft.photos.length > 0 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {draft.photos.map((photo) => (
                <div
                  key={photo.id}
                  style={{
                    backgroundColor: 'var(--color-primary-tint)',
                    border: '1px solid var(--color-border)',
                    borderRadius: 'var(--radius-card)',
                    padding: '10px 12px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                  }}
                >
                  <img
                    src={photo.previewUrl}
                    alt={photo.name}
                    style={{
                      width: '48px',
                      height: '48px',
                      borderRadius: '8px',
                      objectFit: 'cover',
                      flexShrink: 0,
                      border: '1px solid var(--color-border)',
                    }}
                  />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div
                      className="ltr-num"
                      style={{
                        fontSize: '12px',
                        fontWeight: 700,
                        color: 'var(--color-primary)',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap',
                        textAlign: isUrdu ? 'right' : 'left',
                      }}
                    >
                      {photo.name}
                    </div>
                    <div style={{ fontSize: '11px', color: 'var(--color-text-muted)' }}>
                      <span className="ltr-num">{(photo.size / 1024).toFixed(0)}</span> {t.kbUnit} · {t.photoReady}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => removePhoto(photo.id)}
                    aria-label={`${t.removePhotoLabel} ${photo.name}`}
                    style={{
                      width: '32px',
                      height: '32px',
                      border: 'none',
                      background: 'rgba(255,255,255,0.8)',
                      borderRadius: '8px',
                      color: 'var(--color-text)',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: 'pointer',
                      flexShrink: 0,
                    }}
                  >
                    <X size={18} />
                  </button>
                </div>
              ))}
            </div>
          )}

          <p className="field-helper-text" style={{ margin: 0 }}>
            {t.photoHelper}
          </p>
        </div>

        <InputField
          id="issue-landmark"
          label={t.landmarkLabel}
          value={draft.landmark}
          onChange={(e) => updateDraft({ landmark: e.target.value })}
          placeholder={t.landmarkPlaceholder}
          maxLength={140}
        />

        <input
          ref={cameraInputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          capture="environment"
          style={{ display: 'none' }}
          onChange={handleFileChange}
        />
        <input
          ref={galleryInputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          multiple
          style={{ display: 'none' }}
          onChange={handleFileChange}
        />
      </main>

      <div className="sticky-action-bar">
        <Button onClick={handleContinue}>{t.continueBtn}</Button>
      </div>

      <ModalDialog
        open={showPhotoModal}
        icon={<ImageIcon size={32} />}
        title={t.photoModalTitle}
        message={t.photoModalMsg}
        onClose={() => setShowPhotoModal(false)}
        actions={[
          {
            label: t.takePhoto,
            variant: 'primary',
            onClick: () => cameraInputRef.current?.click(),
          },
          {
            label: t.chooseGallery,
            variant: 'secondary',
            onClick: () => galleryInputRef.current?.click(),
          },
          {
            label: t.cancel,
            variant: 'text',
            onClick: () => setShowPhotoModal(false),
          },
        ]}
      />
    </>
  );
}
