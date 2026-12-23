import { pageMetadata } from '@/app/seo';

export const generateMetadata = () => pageMetadata('/faq');

export default function FaqLayout({ children }) {
  return children;
}
