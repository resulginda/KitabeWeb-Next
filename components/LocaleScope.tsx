import type { Locale } from '@/lib/places';

/**
 * Kök layout statik olduğu için <html lang="tr"> sabittir ve ancak tarayıcıda düzeltilir.
 * Bu sarmalayıcı doğru dili sunucudan gelen HTML'e de yazar; kutu üretmez, görünümü değiştirmez.
 */
export function LocaleScope({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  return (
    <div lang={locale} dir={locale === 'ar' ? 'rtl' : 'ltr'} style={{ display: 'contents' }}>
      {children}
    </div>
  );
}
