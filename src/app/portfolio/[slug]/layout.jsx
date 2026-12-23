import { describeText } from '@/app/seo';
import items from '@/data/portfolioData.json';

export const generateMetadata = ({ params }) =>
  describeText(items.find(item => item.slug === params.slug)?.descrption);

export default function PortfolioDetailsLayout({ children }) {
  return children;
}
