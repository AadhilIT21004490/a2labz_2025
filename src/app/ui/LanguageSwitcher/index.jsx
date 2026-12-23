'use client';
import { useLanguage } from '@/app/i18n';

export default function LanguageSwitcher() {
  const { lang, setLang } = useLanguage();
  const next = lang === 'ar' ? 'en' : 'ar';

  return (
    <button
      type="button"
      className="cs-lang_btn"
      lang={next}
      aria-label={next === 'ar' ? 'التبديل إلى العربية' : 'Switch to English'}
      onClick={() => setLang(next)}
    >
      {next === 'ar' ? 'العربية' : 'English'}
    </button>
  );
}
