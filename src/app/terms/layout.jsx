import { describe } from '@/app/seo';

export const generateMetadata = () => describe('/terms');

export default function TermsLayout({ children }) {
  return children;
}
