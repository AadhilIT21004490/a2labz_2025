import { pageMetadata } from '@/app/seo';
import LocationPage from '@/app/ui/LocationPage';

export const generateMetadata = () => pageMetadata('/saudi-arabia');

export default function SaudiArabiaPage() {
  return <LocationPage location="saudi-arabia" />;
}
