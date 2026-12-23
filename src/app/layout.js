import Header from '@/app/ui/Header';
import CustomCursor from '@/app/ui/CustomCursor';
import Footer from '@/app/ui/Footer';
import { getLang } from '@/app/i18n/server';
import { SITE_URL } from '@/app/seo';
import { organization } from '@/app/organization';
import JsonLd from '@/app/ui/JsonLd';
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

// Titles and descriptions of the pages are in src/data/seo.json
export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'A2 Labz - IT Solutions',
};

export default function RootLayout({ children }) {
  const lang = getLang();

  return (
    <html lang={lang} dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      <head>
        <meta name="author" content="A2 Labz" />
        <link rel="icon" href="/images/favicon.ico" sizes="any" />
      </head>
      <body className={`${openSans.variable} ${poppins.variable} ${cairo.variable}`}>
        <JsonLd data={organization} />
        <LanguageProvider lang={lang}>
          <Header />
          <CustomCursor />
          <main>{children}</main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
