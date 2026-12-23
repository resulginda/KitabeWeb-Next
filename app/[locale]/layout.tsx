import { AdSenseScript } from '@/components/AdSenseScript';
import { AdResourceHints } from '@/components/AdResourceHints';
import { LocaleScope } from '@/components/LocaleScope';
import { LOCALES, type Locale } from '@/lib/places';

/** Tüm locale rotaları için paylaşılan layout: /tr, /en, /ru, /ar */
export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const loc = LOCALES.includes(locale as Locale) ? (locale as Locale) : 'tr';
  return (
    <>
      <AdResourceHints />
      <AdSenseScript />
      <LocaleScope locale={loc}>{children}</LocaleScope>
    </>
  );
}
