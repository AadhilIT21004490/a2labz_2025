import { pageMetadata } from '@/app/seo';
import LocationPage from '@/app/ui/LocationPage';

export const generateMetadata = () => pageMetadata('/sri-lanka');

export default function SriLankaPage() {
  return <LocationPage location="sri-lanka" />;
}
