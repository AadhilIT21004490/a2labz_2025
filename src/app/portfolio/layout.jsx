import { pageMetadata } from '@/app/seo';

export const generateMetadata = () => pageMetadata('/portfolio');

export default function PortfolioLayout({ children }) {
  return children;
}
