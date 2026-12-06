import {
  Check,
  CheckCircle2,
  Clock,
  ServerCrash,
  TriangleAlert,
  Wrench,
} from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Button from '../components/common/Button';
import PageHeading from '../components/common/PageHeading';
import StateMessage from '../components/common/StateMessage';
import StatusBadge from '../components/common/StatusBadge';
import { useLanguage } from '../context/LanguageContext';
import { fetchComplaintDetails } from '../services/complaintService';
import { formatDateTime } from '../utils/formatters';
import {
  localizeComplaint,
  localizeHistoryDescription,
  localizeStatus,
} from '../utils/i18n';

const STANDARD_STAGES = [
  { status: 'Submitted', defaultDesc: 'Complaint received.' },
  { status: 'Under Review', defaultDesc: 'Complaint is being checked.' },
  { status: 'Verified', defaultDesc: 'Issue verified by field inspection.' },
  { status: 'In Progress', defaultDesc: 'Work has started.' },
  { status: 'Resolved', defaultDesc: 'Issue has been fixed.' },
];

export default function StatusTimeline() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isUrdu, t } = useLanguage();
  const [detail, setDetail] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadTimeline = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetchComplaintDetails(id);
      setDetail(res);
    } catch (err) {
      setError(err.message || t.errLoadTimeline);
    } finally {
      setLoading(false);
    }
  }, [id, t.errLoadTimeline]);

  useEffect(() => {
    loadTimeline();
  }, [loadTimeline]);

  const complaint = localizeComplaint(detail?.complaint, isUrdu);
  const history = detail?.statusHistory || [];

  const historyByStatus = new Map();
  for (const row of history) {
    historyByStatus.set(row.status, row);
  }

  const stages =
    complaint?.status === 'Rejected'
      ? [
          ...STANDARD_STAGES.filter((s) => historyByStatus.has(s.status)),
          { status: 'Rejected', defaultDesc: 'Complaint could not be processed.' },
        ]
      : STANDARD_STAGES;

  const currentStageIndex = stages.findIndex((s) => s.status === complaint?.status);

  const completedCount = stages.filter((stage, idx) => {
    const isResolvedDone = stage.status === 'Resolved' && complaint?.status === 'Resolved';
    const isPastStage = currentStageIndex >= 0 && idx < currentStageIndex;
    const hasLog = Boolean(historyByStatus.get(stage.status));
    return isResolvedDone || isPastStage || (hasLog && stage.status !== complaint?.status);
  }).length;

  const progressPct =
    complaint?.status === 'Resolved'
      ? 100
      : currentStageIndex >= 0
        ? Math.round(((currentStageIndex + 0.5) / stages.length) * 100)
        : 0;

  return (
    <main className="main-content">
      <PageHeading title={t.timelineTitle} backTo={`/complaints/${id}`} />

      {loading ? (
        <div className="surface-card" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div className="skeleton-box" style={{ width: '45%', height: '16px' }} />
          <div className="skeleton-box" style={{ width: '100%', height: '280px' }} />
        </div>
      ) : error || !complaint ? (
        <StateMessage
          icon={<ServerCrash size={40} />}
          title={t.errLoadTimeline}
          message={error || t.notFoundComplaint}
          actionLabel={t.tryAgain}
          actionVariant="secondary"
          onAction={loadTimeline}
        />
      ) : (
        <>
          <section
            className="surface-card anim-card-in"
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
              padding: '16px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
              <span className="ltr-num" style={{ fontSize: '12px', fontWeight: 700, color: 'var(--color-text-muted)' }}>
                {complaint.complaint_number}
              </span>
              <StatusBadge status={complaint.status} />
            </div>

            <h2
              style={{
                margin: 0,
                fontSize: '17px',
                lineHeight: isUrdu ? '30px' : '22px',
                fontWeight: 700,
                color: 'var(--color-text)',
              }}
            >
              {complaint.title}
            </h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', marginTop: '2px' }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  fontSize: '12px',
                  lineHeight: isUrdu ? '22px' : '16px',
                  fontWeight: 700,
                  color: 'var(--color-primary)',
                }}
              >
                <span>
                  <span className="ltr-num">{completedCount}</span> {t.stepsCompletedOf}{' '}
                  <span className="ltr-num">{stages.length}</span> {t.stepsCompletedTail}
                </span>
                <span className="ltr-num">{progressPct}%</span>
              </div>
              <div
                aria-hidden="true"
                style={{
                  width: '100%',
                  height: '8px',
                  borderRadius: '999px',
                  backgroundColor: 'var(--color-primary-tint)',
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    width: `${progressPct}%`,
                    height: '100%',
                    borderRadius: '999px',
                    backgroundColor:
                      complaint.status === 'Rejected'
                        ? 'var(--color-error)'
                        : 'var(--color-primary)',
                    transition: 'width 0.45s cubic-bezier(0.22, 1, 0.36, 1)',
                  }}
                />
              </div>
            </div>
          </section>

          {history.length === 0 ? (
            <StateMessage
              compact
              icon={<Clock size={32} />}
              title={t.noTimelineTitle}
              message={t.noTimelineMsg}
            />
          ) : (
            <section
              className="surface-card anim-delayed-in"
              style={{
                display: 'flex',
                flexDirection: 'column',
                padding: '16px 14px',
              }}
              aria-label={t.timelineTitle}
            >
              {stages.map((stage, index) => {
                const record = historyByStatus.get(stage.status);
                const isLast = index === stages.length - 1;
                const isRejected = stage.status === 'Rejected';
                const isResolvedComplete =
                  stage.status === 'Resolved' && complaint.status === 'Resolved';
                const isCurrent = stage.status === complaint.status && !isResolvedComplete;
                const isCompleted =
                  isResolvedComplete ||
                  (currentStageIndex >= 0 && index < currentStageIndex) ||
                  (Boolean(record) && !isCurrent && !isRejected);

                const connectorCompleted =
                  isCompleted &&
                  (index < currentStageIndex || complaint.status === 'Resolved');

                const stageTitle = localizeStatus(stage.status, isUrdu);
                const stageDesc = localizeHistoryDescription(
                  record?.description || stage.defaultDesc,
                  isUrdu,
                );

                return (
                  <div
                    key={stage.status}
                    style={{
                      display: 'flex',
                      gap: '12px',
                      alignItems: 'stretch',
                    }}
                  >
                    <div
                      style={{
                        width: '32px',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        flexShrink: 0,
                      }}
                    >
                      {isCompleted ? (
                        <div
                          aria-label={`${stageTitle} ${t.completedBadge}`}
                          style={{
                            width: '32px',
                            height: '32px',
                            borderRadius: '999px',
                            backgroundColor: 'var(--color-primary)',
                            color: '#ffffff',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            boxShadow: '0 0 0 4px var(--color-primary-tint)',
                            flexShrink: 0,
                          }}
                        >
                          <Check size={17} strokeWidth={3} />
                        </div>
                      ) : isRejected ? (
                        <div
                          style={{
                            width: '32px',
                            height: '32px',
                            borderRadius: '999px',
                            backgroundColor: 'var(--color-error)',
                            color: '#ffffff',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            boxShadow: '0 0 0 4px var(--color-error-bg)',
                            flexShrink: 0,
                          }}
                        >
                          <TriangleAlert size={16} strokeWidth={2.5} />
                        </div>
                      ) : isCurrent ? (
                        <div
                          className="timeline-current-node"
                          aria-label={`${stageTitle} ${t.currentStepBadge}`}
                          style={{
                            width: '32px',
                            height: '32px',
                            borderRadius: '999px',
                            backgroundColor: 'var(--color-warning-bg)',
                            border: '2px solid var(--color-warning-border)',
                            color: 'var(--color-warning-number)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            flexShrink: 0,
                          }}
                        >
                          <Wrench size={16} strokeWidth={2.3} />
                        </div>
                      ) : (
                        <div
                          style={{
                            width: '30px',
                            height: '30px',
                            borderRadius: '999px',
                            backgroundColor: 'var(--color-bg)',
                            border: '1.5px dashed var(--color-border-strong)',
                            color: 'var(--color-text-muted)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            flexShrink: 0,
                            opacity: 0.75,
                          }}
                        >
                          <Clock size={14} strokeWidth={2} />
                        </div>
                      )}

                      {!isLast && (
                        <div
                          aria-hidden="true"
                          style={{
                            width: connectorCompleted ? '3px' : '2px',
                            flex: 1,
                            minHeight: '18px',
                            marginTop: '4px',
                            marginBottom: '4px',
                            borderRadius: '999px',
                            backgroundColor: connectorCompleted
                              ? 'var(--color-primary)'
                              : 'var(--color-border)',
                          }}
                        />
                      )}
                    </div>

                    <div
                      className="timeline-step-card"
                      style={{
                        flex: 1,
                        marginBottom: isLast ? 0 : '12px',
                        borderRadius: 'var(--radius-card)',
                        padding: isCompleted || isCurrent || isRejected ? '11px 12px' : '6px 10px',
                        backgroundColor: isCompleted
                          ? 'var(--color-primary-tint-soft)'
                          : isRejected
                            ? 'var(--color-error-bg)'
                            : isCurrent
                              ? 'var(--color-surface)'
                              : 'transparent',
                        border: isCompleted
                          ? '1.5px solid var(--color-primary)'
                          : isRejected
                            ? '1.5px solid var(--color-error)'
                            : isCurrent
                              ? '1.5px solid var(--color-warning-border)'
                              : '1px solid transparent',
                        opacity: isCompleted || isCurrent || isRejected ? 1 : 0.72,
                      }}
                    >
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: '8px',
                          flexWrap: 'wrap',
                        }}
                      >
                        <span
                          style={{
                            fontSize: isCompleted || isCurrent ? '14px' : '13px',
                            lineHeight: isUrdu ? '26px' : '19px',
                            fontWeight: 700,
                            color: isRejected
                              ? 'var(--color-error)'
                              : isCompleted
                                ? 'var(--color-primary)'
                                : isCurrent
                                  ? 'var(--color-warning-text)'
                                  : 'var(--color-text-muted)',
                          }}
                        >
                          {stageTitle}
                        </span>

                        {isCompleted && (
                          <span
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '4px',
                              padding: '2px 8px',
                              borderRadius: '999px',
                              backgroundColor: 'var(--color-primary)',
                              color: '#ffffff',
                              fontSize: '10px',
                              lineHeight: isUrdu ? '18px' : '14px',
                              fontWeight: 700,
                              letterSpacing: isUrdu ? '0' : '0.02em',
                              textTransform: isUrdu ? 'none' : 'uppercase',
                            }}
                          >
                            <CheckCircle2 size={11} strokeWidth={2.5} aria-hidden="true" />
                            <span>{t.completedBadge}</span>
                          </span>
                        )}

                        {isCurrent && (
                          <span
                            style={{
                              padding: '2px 8px',
                              borderRadius: '999px',
                              backgroundColor: 'var(--color-warning-bg)',
                              border: '1px solid var(--color-warning-border)',
                              color: 'var(--color-warning-text)',
                              fontSize: '10px',
                              lineHeight: isUrdu ? '18px' : '14px',
                              fontWeight: 700,
                              textTransform: isUrdu ? 'none' : 'uppercase',
                            }}
                          >
                            {t.currentStepBadge}
                          </span>
                        )}
                      </div>

                      <p
                        style={{
                          margin: '4px 0 0',
                          fontSize: '12px',
                          lineHeight: isUrdu ? '24px' : '17px',
                          color:
                            isCompleted || isCurrent
                              ? 'var(--color-text)'
                              : 'var(--color-text-muted)',
                          fontWeight: isCompleted ? 500 : 400,
                        }}
                      >
                        {stageDesc}
                      </p>

                      <div
                        className={record?.created_at && !isUrdu ? 'ltr-num' : ''}
                        style={{
                          marginTop: '4px',
                          fontSize: '11px',
                          lineHeight: isUrdu ? '20px' : '15px',
                          fontWeight: isCompleted ? 600 : 400,
                          color: isCompleted
                            ? 'var(--color-primary)'
                            : 'var(--color-text-muted)',
                          textAlign: isUrdu ? 'right' : 'left',
                        }}
                      >
                        {record?.created_at
                          ? formatDateTime(record.created_at, isUrdu)
                          : t.awaitingCompletion}
                      </div>
                    </div>
                  </div>
                );
              })}
            </section>
          )}

          {complaint.status === 'Resolved' && (
            <Button onClick={() => navigate(`/complaints/${id}/evidence`)}>
              {t.viewEvidenceFullBtn}
            </Button>
          )}

          {history.length <= 1 && (
            <p className="field-helper-text" style={{ margin: 0 }}>
              {t.initialTimelineNote}
            </p>
          )}
        </>
      )}
    </main>
  );
}
