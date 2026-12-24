import Link from 'next/link';
import type { Locale } from '@/lib/places';
import { legalPath } from '@/lib/legal/types';
import { ContactEmail } from '@/components/ContactEmail';

const COPY: Record<
  Locale,
  { about: string; privacy: string; terms: string; contact: string; cookies: string; tagline: string }
> = {
  tr: {
    about: 'Hakkımızda',
    privacy: 'Gizlilik',
    terms: 'Kullanım Koşulları',
    contact: 'İletişim',
    cookies: 'Çerez ayarları',
    tagline: 'Türkiye kültür mirası rehberi',
  },
  en: {
    about: 'About',
    privacy: 'Privacy',
    terms: 'Terms',
    contact: 'Contact',
    cookies: 'Cookie settings',
    tagline: 'Turkey cultural heritage guide',
  },
  ru: {
    about: 'О нас',
    privacy: 'Конфиденциальность',
    terms: 'Условия',
    contact: 'Контакты',
    cookies: 'Настройки cookie',
    tagline: 'Путеводитель по культурному наследию Турции',
  },
  ar: {
    about: 'من نحن',
    privacy: 'الخصوصية',
    terms: 'الشروط',
    contact: 'اتصل بنا',
    cookies: 'إعدادات ملفات الارتباط',
    tagline: 'دليل التراث الثقافي التركي',
  },
};

/** SSR SEO sayfalarında ortak footer — AdSense güven sinyali */
export function SiteFooter({ locale }: { locale: Locale }) {
  const t = COPY[locale] || COPY.en;
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer site-footer-ssr">
      <div className="site-footer-inner">
        <p className="site-footer-tagline">
          <strong>Kitabe</strong> — {t.tagline}
        </p>
        <nav className="site-footer-nav" aria-label="Legal">
          <Link href={legalPath(locale, 'about')}>{t.about}</Link>
          <Link href={legalPath(locale, 'privacy')}>{t.privacy}</Link>
          <Link href={legalPath(locale, 'terms')}>{t.terms}</Link>
          <Link href={legalPath(locale, 'contact')}>{t.contact}</Link>
          <button type="button" data-cerez-ayar>{t.cookies}</button>
        </nav>
        <p className="site-footer-copy">© {year} Kitabe · <ContactEmail /></p>
      </div>
    </footer>
  );
}
