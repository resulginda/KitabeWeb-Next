/** Tüm liste ve yer sayfalarının dayandığı etiket; yalnız elle tam temizlik için. */
export const ALL_LISTINGS_TAG = 'listings-index';

/** Etiket başlıkta taşındığı için ASCII olmalı ve 256 karakteri aşamaz; şehir önce NFC'ye çevrilir. */
export function cityTag(locale: string, citySlug: string): string {
  let city = citySlug;
  try {
    city = decodeURIComponent(citySlug);
  } catch {
    // geçersiz % dizisi: olduğu gibi kullan
  }
  return `city:${locale}:${encodeURIComponent(city.normalize('NFC').toLowerCase())}`.slice(0, 256);
}

/** Yer ve liste yolu (/{dil}/{şehir}/...) ise şehrinin etiketi, değilse null */
export function cityTagFromPath(path: string): string | null {
  const [, locale, city, rest] = path.split('/');
  return /^(tr|en|ru|ar)$/.test(locale ?? '') && city && rest ? cityTag(locale, city) : null;
}
