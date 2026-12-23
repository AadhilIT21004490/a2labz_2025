import { headers } from 'next/headers';

/** Language of the current request, set in src/middleware.js. */
export const getLang = () => (headers().get('x-lang') === 'ar' ? 'ar' : 'en');
