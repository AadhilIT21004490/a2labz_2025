import { pageMetadata } from '@/app/seo';

export const generateMetadata = () => pageMetadata('/terms');

export default function TermsLayout({ children }) {
  return children;
}
