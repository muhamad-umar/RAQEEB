import { Inbox, Search, ServerCrash } from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ComplaintCard from '../components/cards/ComplaintCard';
import PageHeading from '../components/common/PageHeading';
import StateMessage from '../components/common/StateMessage';
import { useLanguage } from '../context/LanguageContext';
import { fetchComplaints } from '../services/complaintService';
import { localizeComplaint, localizeStatus } from '../utils/i18n';

const FILTER_OPTIONS = ['All', 'Submitted', 'Under Review', 'In Progress', 'Resolved'];

export default function MyComplaints() {
  const navigate = useNavigate();
  const { isUrdu, t } = useLanguage();
  const [complaints, setComplaints] = useState([]);
  const [statusFilter, setStatusFilter] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadList = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetchComplaints('All');
      setComplaints(res.complaints || []);
    } catch (err) {
      setError(err.message || t.homeErrTitle);
    } finally {
      setLoading(false);
    }
  }, [t.homeErrTitle]);

  useEffect(() => {
    loadList();
  }, [loadList]);

  const filtered = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return complaints.filter((c) => {
      const matchesStatus = statusFilter === 'All' || c.status === statusFilter;
      if (!matchesStatus) return false;
      if (!q) return true;
      const loc = localizeComplaint(c, isUrdu);
      return (
        c.complaint_number?.toLowerCase().includes(q) ||
        c.title?.toLowerCase().includes(q) ||
        loc.title?.toLowerCase().includes(q) ||
        c.category?.toLowerCase().includes(q) ||
        c.address?.toLowerCase().includes(q) ||
        loc.address?.toLowerCase().includes(q)
      );
    });
  }, [complaints, statusFilter, searchTerm, isUrdu]);

  return (
    <main className="main-content">
      <PageHeading title={t.myComplaintsHeading} backTo="/" />
      <p className="screen-subtitle">{t.myComplaintsSubtitle}</p>

      {/* Search */}
      <div className="field-control-wrap">
        <Search
          size={18}
          style={{
            position: 'absolute',
            insetInlineStart: '12px',
            color: 'var(--color-text-muted)',
            pointerEvents: 'none',
          }}
          aria-hidden="true"
        />
        <input
          type="search"
          className="field-control"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder={t.searchPlaceholder}
          aria-label={t.searchPlaceholder}
          style={{ paddingInlineStart: '38px', fontSize: '14px', height: '44px' }}
        />
      </div>

      {/* Filter Chips */}
      <div
        role="tablist"
        aria-label={t.myComplaintsHeading}
        style={{
          display: 'flex',
          gap: '8px',
          overflowX: 'auto',
          paddingBottom: '2px',
          scrollbarWidth: 'none',
        }}
      >
        {FILTER_OPTIONS.map((opt) => {
          const active = statusFilter === opt;
          const label = opt === 'All' ? t.filterAll : localizeStatus(opt, isUrdu);
          return (
            <button
              key={opt}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setStatusFilter(opt)}
              style={{
                padding: isUrdu ? '5px 12px' : '8px 12px',
                borderRadius: 'var(--radius-pill)',
                border: active ? '1px solid var(--color-primary)' : '1px solid var(--color-border)',
                backgroundColor: active ? 'var(--color-primary)' : 'var(--color-surface)',
                color: active ? '#ffffff' : 'var(--color-text-muted)',
                fontSize: '12px',
                lineHeight: isUrdu ? '22px' : '17px',
                fontWeight: 700,
                whiteSpace: 'nowrap',
                cursor: 'pointer',
                flexShrink: 0,
              }}
            >
              {label}
            </button>
          );
        })}
      </div>

      {loading ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="surface-card"
              style={{ height: '108px', display: 'flex', flexDirection: 'column', gap: '10px' }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <div className="skeleton-box" style={{ width: '90px', height: '14px' }} />
                <div className="skeleton-box" style={{ width: '80px', height: '20px', borderRadius: '20px' }} />
              </div>
              <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                <div className="skeleton-box" style={{ width: '44px', height: '44px' }} />
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <div className="skeleton-box" style={{ width: '75%', height: '16px' }} />
                  <div className="skeleton-box" style={{ width: '55%', height: '12px' }} />
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : error ? (
        <StateMessage
          icon={<ServerCrash size={40} />}
          title={t.homeErrTitle}
          message={error}
          actionLabel={t.tryAgain}
          actionVariant="secondary"
          onAction={loadList}
        />
      ) : complaints.length === 0 ? (
        <StateMessage
          icon={<Inbox size={44} />}
          title={t.homeEmptyTitle}
          message={t.emptyComplaintsMsg}
          actionLabel={t.homeEmptyBtn}
          onAction={() => navigate('/report')}
        />
      ) : filtered.length === 0 ? (
        <StateMessage
          icon={<Inbox size={40} />}
          title={t.noMatchTitle}
          message={t.noMatchMsg}
          actionLabel={t.resetFiltersBtn}
          actionVariant="secondary"
          onAction={() => {
            setStatusFilter('All');
            setSearchTerm('');
          }}
        />
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {filtered.map((complaint) => (
            <ComplaintCard
              key={complaint.id}
              complaint={complaint}
              onClick={() => navigate(`/complaints/${complaint.id}`)}
            />
          ))}
        </div>
      )}
    </main>
  );
}
