import {
  Construction,
  Droplets,
  Ellipsis,
  Lightbulb,
  Trash2,
  Waves,
} from 'lucide-react';

export function getCategoryIcon(categoryOrKey) {
  const val = String(categoryOrKey || '').toLowerCase();
  if (val.includes('road') || val.includes('pothole') || val === 'construction') {
    return Construction;
  }
  if (val.includes('drain') || val.includes('sewer') || val === 'waves') {
    return Waves;
  }
  if (val.includes('garbage') || val.includes('waste') || val === 'trash') {
    return Trash2;
  }
  if (val.includes('light') || val === 'lightbulb') {
    return Lightbulb;
  }
  if (val.includes('water') || val === 'droplets') {
    return Droplets;
  }
  return Ellipsis;
}

export default function CategoryIcon({ category, size = 20, tileSize = 39 }) {
  const Icon = getCategoryIcon(category);
  return (
    <div
      className="icon-tile"
      style={{ width: tileSize, height: tileSize }}
      aria-hidden="true"
    >
      <Icon size={size} strokeWidth={2} />
    </div>
  );
}
