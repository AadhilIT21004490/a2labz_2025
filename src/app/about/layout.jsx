import { describe } from '@/app/seo';

export const generateMetadata = () => describe('/about');

export default function AboutLayout({ children }) {
  return children;
}
