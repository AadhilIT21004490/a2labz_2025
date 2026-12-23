import pages from '@/data/seo.json';
import services from '@/data/services.json';
import projects from '@/data/portfolioData.json';
import { localPath } from './i18n/paths';
import { SITE_URL } from './seo';

// New services and projects are added by themselves; other pages come from seo.json
export default function sitemap() {
  const paths = [
    ...Object.keys(pages),
    ...services.map(item => `/service/${item.slug}`),
    ...projects.map(item => `/portfolio/${item.slug}`),
  ];
  return paths.flatMap(path =>
    ['en', 'ar'].map(lang => ({ url: `${SITE_URL}${localPath(path, lang).replace(/^\/$/, '')}` }))
  );
}
