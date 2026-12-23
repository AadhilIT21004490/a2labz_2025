import { pageMetadata } from '@/app/seo';

export const generateMetadata = () => pageMetadata('/contact');

export default function ContactLayout({ children }) {
  return children;
}
