import { CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import CategoryIcon from '../common/CategoryIcon';

export default function CategoryCard({ category, selected, onSelect }) {
  const { isUrdu } = useLanguage();

  return (
    <button
      type="button"
      onClick={() => onSelect(category.id)}
      aria-pressed={selected}
      style={{
        width: '100%',
        minHeight: '65px',
        backgroundColor: selected ? 'var(--color-primary-tint-soft)' : 'var(--color-surface)',
        border: selected
          ? '1.5px solid var(--color-primary)'
          : '1px solid var(--color-border)',
        borderRadius: 'var(--radius-card)',
        padding: '12px 14px',
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        cursor: 'pointer',
        textAlign: isUrdu ? 'right' : 'left',
        transition: 'border-color 0.15s ease, background-color 0.15s ease',
      }}
    >
      <CategoryIcon category={category.iconKey} size={22} tileSize={39} />
      <div style={{ flex: 1, minWidth: 0 }}>
        <div
          style={{
            fontSize: isUrdu ? '14px' : '13px',
            lineHeight: isUrdu ? '28px' : '18px',
            fontWeight: 700,
            color: selected ? 'var(--color-primary)' : 'var(--color-text)',
          }}
        >
          {isUrdu ? category.urduLabel : category.label}
        </div>
      </div>
      <CheckCircle2
        size={22}
        strokeWidth={2}
        color={selected ? '#0B5D4B' : '#9EB0A8'}
        aria-hidden="true"
      />
    </button>
  );
}
