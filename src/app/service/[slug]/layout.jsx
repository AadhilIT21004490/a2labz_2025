import { describeText } from '@/app/seo';
import items from '@/data/services.json';

export const generateMetadata = ({ params }) =>
  describeText(items.find(item => item.slug === params.slug)?.description);

export default function ServiceDetailsLayout({ children }) {
  return children;
}
