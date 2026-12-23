import { pageMetadata } from '@/app/seo';

export const generateMetadata = () => pageMetadata('/team');

export default function TeamLayout({ children }) {
  return children;
}
