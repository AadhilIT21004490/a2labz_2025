import { cookies } from 'next/headers';
import ar from '@/data/ar.json';
import descriptions from '@/data/descriptions.json';

// Descriptions shown by search engines. Pages are listed in src/data/descriptions.json;
// services and projects use the start of their own text.

const isArabic = () => cookies().get('lang')?.value === 'ar';

export function describe(path) {
  return { description: descriptions[path][isArabic() ? 'ar' : 'en'] };
}

export function describeText(text) {
  if (!text) return {};
  const clean = text.replace(/\s+/g, ' ').trim();
  const full = (isArabic() && ar[clean.replace(/’/g, "'")]) || clean;
  if (full.length <= 160) return { description: full };
  // Cut at the last whole word
  return { description: `${full.slice(0, 158).replace(/[\s,،.—-]*\s\S*$/, '')}…` };
}
