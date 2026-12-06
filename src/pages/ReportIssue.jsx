import { TriangleAlert } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import CategoryCard from '../components/cards/CategoryCard';
import Button from '../components/common/Button';
import ModalDialog from '../components/common/ModalDialog';
import PageHeading from '../components/common/PageHeading';
import { useLanguage } from '../context/LanguageContext';
import { useReportDraft } from '../context/ReportDraftContext';
import { ISSUE_CATEGORIES } from '../utils/formatters';

export default function ReportIssue() {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const { draft, updateDraft, hasUnsavedWork, resetDraft } = useReportDraft();

  const [error, setError] = useState('');
  const [showDiscard, setShowDiscard] = useState(false);

  function handleSelect(categoryId) {
    updateDraft({ category: categoryId });
    if (error) setError('');
  }

  function handleContinue() {
    if (!draft.category) {
      setError(t.step1Err);
      return;
    }
    navigate('/report/details');
  }

  function handleBack() {
    if (hasUnsavedWork()) {
      setShowDiscard(true);
    } else {
      navigate('/');
    }
  }

  return (
    <>
      <main className="main-content has-sticky-cta">
        <PageHeading title={t.reportHeading} onBack={handleBack} />

        <p className="step-kicker">{t.step1Kicker}</p>
        <p className="screen-subtitle">{t.step1Prompt}</p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {ISSUE_CATEGORIES.map((cat) => (
            <CategoryCard
              key={cat.id}
              category={cat}
              selected={draft.category === cat.id}
              onSelect={handleSelect}
            />
          ))}
        </div>

        {error ? (
          <div className="field-error-text" role="alert">
            <TriangleAlert size={14} strokeWidth={2.2} aria-hidden="true" />
            <span>{error}</span>
          </div>
        ) : (
          <p className="field-helper-text" style={{ margin: 0 }}>
            {t.step1Helper}
          </p>
        )}
      </main>

      <div className="sticky-action-bar">
        <Button onClick={handleContinue}>{t.continueBtn}</Button>
      </div>

      <ModalDialog
        open={showDiscard}
        dangerIcon
        icon={<TriangleAlert size={32} />}
        title={t.discardTitle}
        message={t.discardMsg}
        onClose={() => setShowDiscard(false)}
        actions={[
          {
            label: t.keepEditing,
            variant: 'primary',
            onClick: () => setShowDiscard(false),
          },
          {
            label: t.discardBtn,
            variant: 'secondary',
            onClick: () => {
              resetDraft();
              setShowDiscard(false);
              navigate('/');
            },
          },
        ]}
      />
    </>
  );
}
