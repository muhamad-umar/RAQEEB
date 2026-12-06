import { CirclePlus, Inbox, Info, ServerCrash } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ComplaintCard from '../components/cards/ComplaintCard';
import Button from '../components/common/Button';
import StateMessage from '../components/common/StateMessage';
import { useLanguage } from '../context/LanguageContext';
import { fetchHomeBootstrap } from '../services/complaintService';

export default function Home() {
  const navigate = useNavigate();
  const { isUrdu, t, setLanguage, setUnreadCount } = useLanguage();

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadHome = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetchHomeBootstrap();
      setData(res);
      setUnreadCount(res.unreadNotificationsCount ?? 0);
      if (res.profile?.preferred_language) {
        setLanguage(res.profile.preferred_language, false);
      }
    } catch (err) {
      setError(err.message || t.homeErrTitle);
    } finally {
      setLoading(false);
    }
  }, [setLanguage, setUnreadCount, t.homeErrTitle]);

  useEffect(() => {
    loadHome();
  }, [loadHome]);

  const openCount = data?.summary?.openCount ?? 0;
  const resolvedCount = data?.summary?.resolvedCount ?? 0;
  const recentComplaints = data?.recentComplaints ?? [];

  return (
    <main className="main-content">
      {/* Hero Section — Figma S-01 Home Screen A */}
      <section
        style={{
          backgroundColor: 'var(--color-primary-tint)',
          borderRadius: 'var(--radius-hero)',
          padding: '14px',
          display: 'flex',
          flexDirection: 'column',
          gap: '8px',
        }}
      >
        <h1
          style={{
            margin: 0,
            fontSize: '20px',
            lineHeight: isUrdu ? '36px' : '24px',
            fontWeight: 700,
            color: 'var(--color-primary)',
          }}
        >
          {t.heroTitle}
        </h1>
        <p
          style={{
            margin: 0,
            fontSize: '13px',
            lineHeight: isUrdu ? '26px' : '18px',
            color: 'var(--color-text-subtle)',
          }}
        >
          {t.heroSubtitle}
        </p>
        <Button
          onClick={() => navigate('/report')}
          icon={<CirclePlus size={22} strokeWidth={2} />}
        >
          {t.heroBtn}
        </Button>
      </section>

      {/* Complaint Overview */}
      <div className="section-header-row">
        <h2 className="section-heading">{t.overviewHeading}</h2>
      </div>

      <section
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '10px',
        }}
        aria-label={t.overviewHeading}
      >
        <div
          className="surface-card"
          style={{
            padding: '8px 14px 10px',
            minHeight: '68px',
            display: 'flex',
            flexDirection: 'column',
            gap: '4px',
          }}
        >
          <span
            style={{
              fontSize: '12px',
              lineHeight: isUrdu ? '22px' : '16px',
              color: 'var(--color-text-subtle)',
            }}
          >
            {t.statOpen}
          </span>
          {loading ? (
            <div className="skeleton-box" style={{ width: '42px', height: '28px' }} />
          ) : (
            <span
              className="ltr-num"
              style={{
                fontSize: '25px',
                lineHeight: '30px',
                fontWeight: 700,
                color: 'var(--color-warning-number)',
                textAlign: isUrdu ? 'right' : 'left',
              }}
            >
              {openCount}
            </span>
          )}
        </div>

        <div
          className="surface-card"
          style={{
            padding: '8px 14px 10px',
            minHeight: '68px',
            display: 'flex',
            flexDirection: 'column',
            gap: '4px',
          }}
        >
          <span
            style={{
              fontSize: '12px',
              lineHeight: isUrdu ? '22px' : '16px',
              color: 'var(--color-text-subtle)',
            }}
          >
            {t.statResolved}
          </span>
          {loading ? (
            <div className="skeleton-box" style={{ width: '42px', height: '28px' }} />
          ) : (
            <span
              className="ltr-num"
              style={{
                fontSize: '25px',
                lineHeight: '30px',
                fontWeight: 700,
                color: 'var(--color-success-strong)',
                textAlign: isUrdu ? 'right' : 'left',
              }}
            >
              {resolvedCount}
            </span>
          )}
        </div>
      </section>

      {/* Recent Complaints */}
      <div className="section-header-row">
        <h2 className="section-heading">{t.recentHeading}</h2>
        <button
          type="button"
          className="link-action"
          onClick={() => navigate('/complaints')}
        >
          {t.seeAll}
        </button>
      </div>

      {loading ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div className="surface-card" style={{ height: '94px', display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div className="skeleton-box" style={{ width: '39px', height: '39px' }} />
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <div className="skeleton-box" style={{ width: '75%', height: '14px' }} />
              <div className="skeleton-box" style={{ width: '45%', height: '12px' }} />
            </div>
          </div>
          <div className="surface-card" style={{ height: '94px', display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div className="skeleton-box" style={{ width: '39px', height: '39px' }} />
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <div className="skeleton-box" style={{ width: '68%', height: '14px' }} />
              <div className="skeleton-box" style={{ width: '40%', height: '12px' }} />
            </div>
          </div>
        </div>
      ) : error ? (
        <StateMessage
          compact
          icon={<ServerCrash size={28} />}
          title={t.homeErrTitle}
          message={error}
          actionLabel={t.tryAgain}
          actionVariant="secondary"
          onAction={loadHome}
        />
      ) : recentComplaints.length === 0 ? (
        <StateMessage
          compact
          icon={<Inbox size={28} />}
          title={t.homeEmptyTitle}
          message={t.homeEmptyMsg}
          actionLabel={t.homeEmptyBtn}
          actionIcon={<CirclePlus size={20} />}
          onAction={() => navigate('/report')}
        />
      ) : (
        <section style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {recentComplaints.map((complaint) => (
            <ComplaintCard
              key={complaint.id}
              variant="home"
              complaint={complaint}
              onClick={() => navigate(`/complaints/${complaint.id}`)}
            />
          ))}
        </section>
      )}

      {/* Emergency Notice */}
      <aside className="emergency-aside">
        <Info size={16} strokeWidth={2} style={{ flexShrink: 0, marginTop: '4px' }} />
        <span>{t.emergencyNotice}</span>
      </aside>
    </main>
  );
}
