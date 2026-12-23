'use client';
import { usePathname } from 'next/navigation';
import { useLanguage } from '@/app/i18n';
import { basePath, localPath } from '@/app/i18n/paths';

export default function LanguageSwitcher() {
  const { lang } = useLanguage();
  const next = lang === 'ar' ? 'en' : 'ar';
  const href = localPath(basePath(usePathname()), next);

  // A plain link: changing language reloads the page in the other direction
  return (
    <a
      href={href}
      hrefLang={next}
      lang={next}
      className="cs-lang_btn"
      aria-label={next === 'ar' ? 'التبديل إلى العربية' : 'Switch to English'}
      onClick={() => {
        // Remembered for the next visit to the home page
        document.cookie = `lang=${next}; path=/; max-age=31536000; samesite=lax`;
      }}
    >
      {next === 'ar' ? 'العربية' : 'English'}
    </a>
  );
}
