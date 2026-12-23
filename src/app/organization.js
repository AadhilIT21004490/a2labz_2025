import socialLinks from '@/data/socialLinks.json';
import { SITE_URL } from './seo';

const office = (path, name, telephone, address) => ({
  '@type': 'ProfessionalService',
  '@id': `${SITE_URL}${path}#office`,
  name,
  url: `${SITE_URL}${path}`,
  image: `${SITE_URL}/images/og.jpg`,
  telephone,
  email: 'contact.a2labz@gmail.com',
  address: { '@type': 'PostalAddress', ...address },
  parentOrganization: { '@id': `${SITE_URL}/#organization` },
});

// Keep the phone numbers and addresses the same as in ContactInfoWidget
export const organization = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: 'A2 Labz',
      url: SITE_URL,
      logo: `${SITE_URL}/images/a2lg_footer.png`,
      email: 'contact.a2labz@gmail.com',
      sameAs: socialLinks.map(link => link.href),
    },
    office('/saudi-arabia', 'A2 Labz Riyadh', '+966533804575', {
      streetAddress: 'RRDE3390, 7853, Al Aarid',
      addressLocality: 'Riyadh',
      postalCode: '13335',
      addressCountry: 'SA',
    }),
    office('/sri-lanka', 'A2 Labz Colombo', ['+94752203374', '+94766611917'], {
      streetAddress: '166/16, Elvitigala Mw',
      addressLocality: 'Colombo 8',
      addressCountry: 'LK',
    }),
  ],
};
