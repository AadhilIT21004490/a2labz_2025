'use client';
import Link from 'next/link';
import { useLanguage } from '@/app/i18n';
import { localPath } from '@/app/i18n/paths';

/** next/link that stays in the current language. */
export default function LocalLink({ href, ...props }) {
  const { lang } = useLanguage();
  return <Link href={localPath(href, lang)} {...props} />;
}
