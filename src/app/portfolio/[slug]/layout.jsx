import { projectMetadata } from '@/app/seo';
import items from '@/data/portfolioData.json';

export const generateMetadata = ({ params }) =>
  projectMetadata(items.find(item => item.slug === params.slug));

export default function PortfolioDetailsLayout({ children }) {
  return children;
}
