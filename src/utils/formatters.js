export const ISSUE_CATEGORIES = [
  {
    id: 'Damaged Road / Pothole',
    label: 'Damaged Road / Pothole',
    urduLabel: 'ٹوٹا روڈ / گڑھا',
    iconKey: 'construction',
  },
  {
    id: 'Drainage / Sewerage',
    label: 'Drainage / Sewerage',
    urduLabel: 'نکاسی آب / سیوریج',
    iconKey: 'waves',
  },
  {
    id: 'Garbage / Waste',
    label: 'Garbage / Waste',
    urduLabel: 'کوڑا کرکٹ',
    iconKey: 'trash',
  },
  {
    id: 'Streetlight',
    label: 'Streetlight',
    urduLabel: 'اسٹریٹ لائٹ',
    iconKey: 'lightbulb',
  },
  {
    id: 'Water Supply',
    label: 'Water Supply',
    urduLabel: 'پانی کی فراہمی',
    iconKey: 'droplets',
  },
  {
    id: 'Other',
    label: 'Other',
    urduLabel: 'دیگر مسئلہ',
    iconKey: 'ellipsis',
  },
];

export const COMPLAINT_STATUSES = [
  'Submitted',
  'Under Review',
  'Verified',
  'In Progress',
  'Resolved',
  'Rejected',
];

const URDU_MONTHS = [
  'جنوری',
  'فروری',
  'مارچ',
  'اپریل',
  'مئی',
  'جون',
  'جولائی',
  'اگست',
  'ستمبر',
  'اکتوبر',
  'نومبر',
  'دسمبر',
];

export function formatShortDate(iso, isUrdu = false) {
  if (!iso) return '';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  if (isUrdu) {
    const day = String(d.getDate()).padStart(2, '0');
    const month = URDU_MONTHS[d.getMonth()] || '';
    const year = d.getFullYear();
    return `${day} ${month} ${year}`;
  }
  return d.toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

export function formatDateTime(iso, isUrdu = false) {
  if (!iso) return '';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  const datePart = formatShortDate(iso, isUrdu);
  if (isUrdu) {
    const hours = d.getHours();
    const hour12 = hours % 12 || 12;
    const minutes = String(d.getMinutes()).padStart(2, '0');
    const period = hours >= 12 ? 'شام' : 'صبح';
    return `${datePart} · ${hour12}:${minutes} ${period}`;
  }
  const timePart = d.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });
  return `${datePart} · ${timePart}`;
}

export function formatCoords(lat, lng) {
  if (lat === null || lat === undefined || lng === null || lng === undefined) {
    return null;
  }
  const nLat = Number(lat);
  const nLng = Number(lng);
  if (!Number.isFinite(nLat) || !Number.isFinite(nLng)) return null;
  return `${nLat.toFixed(5)}, ${nLng.toFixed(5)}`;
}
