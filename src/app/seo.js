import ar from '@/data/ar.json';
import pages from '@/data/seo.json';
import { getLang } from './i18n/server';
import { localPath } from './i18n/paths';

export const SITE_URL = 'https://a2labz.com';

const inLang = text => {
  const clean = text.replace(/\s+/g, ' ').trim();
  return (getLang() === 'ar' && ar[clean.replace(/’/g, "'")]) || clean;
};

// Search engines show about 160 characters; cut at the last whole word
const shorten = text =>
  text.length <= 160 ? text : `${text.slice(0, 158).replace(/[\s,،.—-]*\s\S*$/, '')}…`;

function metadata(path, title, description) {
  const lang = getLang();
  const url = localPath(path, lang);
  return {
    title,
    description,
    alternates: {
      canonical: url,
      // Tells Google which version to show to English and Arabic searchers
      languages: { en: path, ar: localPath(path, 'ar'), 'x-default': path },
    },
    openGraph: {
      type: 'website',
      siteName: 'A2 Labz',
      title,
      description,
      url,
      locale: lang === 'ar' ? 'ar_SA' : 'en_US',
      images: [{ url: '/images/og.jpg', width: 1200, height: 630, alt: 'A2 Labz' }],
    },
    twitter: { card: 'summary_large_image' },
  };
}

/** Pages listed in src/data/seo.json. */
export function pageMetadata(path) {
  const { title, description } = pages[path][getLang()];
  return metadata(path, title, description);
}

export function serviceMetadata(service) {
  if (!service) return {};
  const name = inLang(service.seoName || service.title);
  const where = getLang() === 'ar' ? 'في السعودية وسريلانكا' : 'in Saudi Arabia & Sri Lanka';
  return metadata(
    `/service/${service.slug}`,
    `${name} ${where} | A2 Labz`,
    shorten(inLang(service.description))
  );
}

export function projectMetadata(project) {
  if (!project) return {};
  return metadata(
    `/portfolio/${project.slug}`,
    `${inLang(project.title)} | A2 Labz`,
    shorten(inLang(project.descrption))
  );
}
