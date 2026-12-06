import {
  CheckCircle2,
  Clock,
  FileSearch,
  ShieldCheck,
  TriangleAlert,
  Wrench,
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { localizeStatus } from '../../utils/i18n';

const STATUS_META = {
  Submitted: { cls: 'status-badge--submitted', Icon: Clock },
  'Under Review': { cls: 'status-badge--under-review', Icon: FileSearch },
  Verified: { cls: 'status-badge--verified', Icon: ShieldCheck },
  'In Progress': { cls: 'status-badge--in-progress', Icon: Wrench },
  Resolved: { cls: 'status-badge--resolved', Icon: CheckCircle2 },
  Rejected: { cls: 'status-badge--rejected', Icon: TriangleAlert },
};

export default function StatusBadge({ status = 'Submitted' }) {
  const { isUrdu } = useLanguage();
  const meta = STATUS_META[status] || STATUS_META.Submitted;
  const Icon = meta.Icon;

  return (
    <span className={`status-badge ${meta.cls}`}>
      <Icon size={12} strokeWidth={2.2} aria-hidden="true" />
      <span>{localizeStatus(status, isUrdu)}</span>
    </span>
  );
}
