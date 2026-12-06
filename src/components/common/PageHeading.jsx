import { ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';

export default function PageHeading({ title, onBack, backTo }) {
  const navigate = useNavigate();
  const { t } = useLanguage();

  function handleBack() {
    if (onBack) {
      onBack();
      return;
    }
    if (backTo) {
      navigate(backTo);
      return;
    }
    navigate(-1);
  }

  return (
    <div className="page-heading">
      <button
        type="button"
        className="back-btn"
        onClick={handleBack}
        aria-label={t.back}
      >
        <ChevronLeft size={20} strokeWidth={2.2} />
      </button>
      <h1 className="page-title">{title}</h1>
    </div>
  );
}
