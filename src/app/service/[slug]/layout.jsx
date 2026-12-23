import { SITE_URL, serviceMetadata } from '@/app/seo';
import JsonLd from '@/app/ui/JsonLd';
import items from '@/data/services.json';

const findService = params => items.find(item => item.slug === params.slug);

export const generateMetadata = ({ params }) => serviceMetadata(findService(params));

export default function ServiceDetailsLayout({ params, children }) {
  const service = findService(params);
  return (
    <>
      {service && (
        <JsonLd
          data={{
            '@context': 'https://schema.org',
            '@type': 'Service',
            name: service.title,
            description: service.description,
            url: `${SITE_URL}/service/${service.slug}`,
            provider: { '@id': `${SITE_URL}/#organization` },
            areaServed: ['Saudi Arabia', 'Sri Lanka'].map(name => ({ '@type': 'Country', name })),
          }}
        />
      )}
      {children}
    </>
  );
}
