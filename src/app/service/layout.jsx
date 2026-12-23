import { pageMetadata } from '@/app/seo';

export const generateMetadata = () => pageMetadata('/service');

export default function ServiceLayout({ children }) {
  return children;
}
