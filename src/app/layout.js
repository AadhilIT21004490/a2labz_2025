import { cookies } from 'next/headers';
import Header from '@/app/ui/Header';
import CustomCursor from '@/app/ui/CustomCursor';
import Footer from '@/app/ui/Footer';
import { describe } from '@/app/seo';
import { LanguageProvider } from '@/app/i18n';
import 'swiper/css';
import 'swiper/css/pagination';
import './scss/index.scss';
import { Cairo, Poppins, Open_Sans } from 'next/font/google';

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  variable: '--primary-font',
});
const openSans = Open_Sans({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  variable: '--secondary-font',
});
const cairo = Cairo({
  subsets: ['arabic', 'latin'],
  weight: ['400', '600', '700'],
  variable: '--arabic-font',
  preload: false,
});

// Pages without their own description use this one
export const generateMetadata = () => describe('/');

export default function RootLayout({ children }) {
  const lang = cookies().get('lang')?.value === 'ar' ? 'ar' : 'en';

  return (
    <html lang={lang} dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      <head>
        <meta name="author" content="Laralink" />
        <link rel="icon" href="/images/favicon.ico" sizes="any" />
        <title>
          {lang === 'ar'
            ? 'A2 Labz - حلول تقنية المعلومات'
            : 'A2 Labz - IT Solutions'}
        </title>
      </head>
      <body className={`${openSans.variable} ${poppins.variable} ${cairo.variable}`}>
        <LanguageProvider initialLang={lang}>
          <Header />
          <CustomCursor />
          <main>{children}</main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
