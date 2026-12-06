import { LocateFixed, MapPin, TriangleAlert } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/common/Button';
import ModalDialog from '../components/common/ModalDialog';
import PageHeading from '../components/common/PageHeading';
import InputField from '../components/forms/InputField';
import { useLanguage } from '../context/LanguageContext';
import { useReportDraft } from '../context/ReportDraftContext';
import { formatCoords } from '../utils/formatters';
import { localizeAddressDefault } from '../utils/i18n';

export default function ConfirmLocation() {
  const navigate = useNavigate();
  const { isUrdu, t } = useLanguage();
  const { draft, updateLocation } = useReportDraft();

  const [locLoading, setLocLoading] = useState(false);
  const [locStatusMsg, setLocStatusMsg] = useState('');
  const [locError, setLocError] = useState('');
  const [addressError, setAddressError] = useState('');
  const [showPermModal, setShowPermModal] = useState(false);

  useEffect(() => {
    if (!draft.category) {
      navigate('/report', { replace: true });
    }
  }, [draft.category, navigate]);

  if (!draft.category) return null;

  function handleMapClick(e) {
    const rect = e.currentTarget.getBoundingClientRect();
    const xPct = Math.max(8, Math.min(92, ((e.clientX - rect.left) / rect.width) * 100));
    const yPct = Math.max(12, Math.min(88, ((e.clientY - rect.top) / rect.height) * 100));

    const latOffset = ((50 - yPct) / 100) * 0.015;
    const lngOffset = ((xPct - 50) / 100) * 0.015;
    const nextLat = Number((31.418 + latOffset).toFixed(6));
    const nextLng = Number((73.079 + lngOffset).toFixed(6));

    updateLocation({
      pinX: xPct,
      pinY: yPct,
      latitude: nextLat,
      longitude: nextLng,
      source: 'pin',
    });
    setLocStatusMsg(t.locPinAdjusted);
    setLocError('');
  }

  function requestBrowserLocation() {
    setShowPermModal(false);
    setLocError('');
    setLocStatusMsg('');

    if (!navigator.geolocation) {
      setLocError(t.locErrUnsupported);
      return;
    }

    setLocLoading(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = Number(pos.coords.latitude.toFixed(6));
        const lng = Number(pos.coords.longitude.toFixed(6));
        updateLocation({
          latitude: lat,
          longitude: lng,
          pinX: 50,
          pinY: 50,
          source: 'gps',
        });
        setLocStatusMsg(`${t.locDetectedPrefix} (${lat.toFixed(4)}, ${lng.toFixed(4)}). ${t.locDetectedSuffix}`);
        setLocLoading(false);
      },
      (err) => {
        setLocLoading(false);
        if (err.code === err.PERMISSION_DENIED) {
          setLocError(t.locErrDenied);
        } else if (err.code === err.POSITION_UNAVAILABLE) {
          setLocError(t.locErrUnavailable);
        } else {
          setLocError(t.locErrTimeout);
        }
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 30000 },
    );
  }

  const displayAddress = localizeAddressDefault(draft.location.address, isUrdu);

  function handleConfirm() {
    if (!displayAddress.trim() || displayAddress.trim().length < 3) {
      setAddressError(t.locErrAddress);
      return;
    }
    updateLocation({ address: displayAddress.trim(), confirmed: true });
    navigate('/report/review');
  }

  const coordsLabel = formatCoords(draft.location.latitude, draft.location.longitude);

  return (
    <>
      <main className="main-content has-sticky-cta">
        <PageHeading title={t.locationHeading} backTo="/report/details" />

        <p className="step-kicker">{t.step3Kicker}</p>
        <p className="screen-subtitle">{t.locationPrompt}</p>

        {/* Illustrative Map */}
        <div
          role="button"
          tabIndex={0}
          onClick={handleMapClick}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              updateLocation({ pinX: 50, pinY: 50 });
            }
          }}
          aria-label={t.mapHint}
          style={{
            position: 'relative',
            width: '100%',
            height: '216px',
            backgroundColor: 'var(--color-primary-tint)',
            borderRadius: 'var(--radius-control)',
            border: '1px solid var(--color-border)',
            overflow: 'hidden',
            cursor: 'crosshair',
          }}
        >
          <div style={{ position: 'absolute', left: 0, right: 0, top: '64px', height: '18px', backgroundColor: '#ffffff' }} />
          <div style={{ position: 'absolute', left: 0, right: 0, top: '156px', height: '14px', backgroundColor: '#ffffff' }} />
          <div style={{ position: 'absolute', top: 0, bottom: 0, left: '22%', width: '16px', backgroundColor: '#ffffff' }} />
          <div style={{ position: 'absolute', top: 0, bottom: 0, left: '72%', width: '18px', backgroundColor: '#ffffff' }} />

          <span
            style={{
              position: 'absolute',
              top: '10px',
              insetInlineStart: '12px',
              fontSize: '10px',
              lineHeight: isUrdu ? '18px' : '15px',
              color: 'var(--color-text-muted)',
              backgroundColor: 'rgba(255, 255, 255, 0.88)',
              padding: '2px 8px',
              borderRadius: '10px',
              fontWeight: 600,
            }}
          >
            {t.mapHint}
          </span>

          <span
            style={{
              position: 'absolute',
              top: '85px',
              left: '30%',
              fontSize: '10px',
              lineHeight: isUrdu ? '18px' : '15px',
              fontWeight: 700,
              color: 'var(--color-text-muted)',
              letterSpacing: isUrdu ? '0' : '0.04em',
            }}
          >
            {t.mapStreet}
          </span>

          {coordsLabel && (
            <span
              className="ltr-num"
              style={{
                position: 'absolute',
                bottom: '10px',
                right: '10px',
                fontSize: '11px',
                fontWeight: 600,
                color: 'var(--color-primary)',
                backgroundColor: 'rgba(255, 255, 255, 0.92)',
                padding: '3px 8px',
                borderRadius: '10px',
                border: '1px solid var(--color-border)',
              }}
            >
              {coordsLabel}
            </span>
          )}

          <div
            style={{
              position: 'absolute',
              left: `${draft.location.pinX}%`,
              top: `${draft.location.pinY}%`,
              transform: 'translate(-50%, -90%)',
              color: 'var(--color-primary)',
              filter: 'drop-shadow(0 3px 4px rgba(8,27,25,0.25))',
              transition: 'left 0.12s ease, top 0.12s ease',
            }}
          >
            <MapPin size={36} strokeWidth={2.2} fill="#E0EEEA" />
          </div>
        </div>

        {/* Confirmed / Editable Address Card */}
        <div className="surface-card" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <InputField
            id="location-address"
            label={t.addressLabel}
            value={displayAddress}
            onChange={(e) => {
              updateLocation({ address: e.target.value });
              if (addressError) setAddressError('');
            }}
            placeholder={t.addressPlaceholder}
            error={addressError}
          />
          {coordsLabel && (
            <div style={{ fontSize: '12px', color: 'var(--color-text-muted)', lineHeight: isUrdu ? '22px' : '17px' }}>
              {t.selectedCoords} <strong className="ltr-num">{coordsLabel}</strong>
            </div>
          )}
        </div>

        {locStatusMsg && (
          <div
            style={{
              backgroundColor: 'var(--color-primary-tint)',
              borderRadius: 'var(--radius-card)',
              padding: '10px 12px',
              fontSize: '12px',
              lineHeight: isUrdu ? '24px' : '17px',
              fontWeight: 600,
              color: 'var(--color-primary)',
            }}
          >
            {locStatusMsg}
          </div>
        )}

        {locError && (
          <div
            role="alert"
            style={{
              backgroundColor: 'var(--color-error-bg)',
              border: '1px solid var(--color-error)',
              borderRadius: 'var(--radius-card)',
              padding: '10px 12px',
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
            <span>{locError}</span>
          </div>
        )}

        <Button
          variant="secondary"
          loading={locLoading}
          onClick={() => setShowPermModal(true)}
          icon={<LocateFixed size={18} />}
        >
          {locLoading ? t.detectingLoc : t.useCurrentLoc}
        </Button>
      </main>

      <div className="sticky-action-bar">
        <Button onClick={handleConfirm}>{t.confirmLocBtn}</Button>
      </div>

      <ModalDialog
        open={showPermModal}
        icon={<MapPin size={32} />}
        title={t.locPermTitle}
        message={t.locPermMsg}
        onClose={() => setShowPermModal(false)}
        actions={[
          {
            label: t.allowLoc,
            variant: 'primary',
            onClick: requestBrowserLocation,
          },
          {
            label: t.enterManually,
            variant: 'secondary',
            onClick: () => setShowPermModal(false),
          },
        ]}
      />
    </>
  );
}
