import { pageMetadata } from '@/app/seo';

export const generateMetadata = () => pageMetadata('/about');

export default function AboutLayout({ children }) {
  return children;
}
