export const APP_STORE_URL = 'https://apps.apple.com/tr/app/kitabe-turkey-travel-guide/id6759072943';
export const PLAY_STORE_URL = 'https://play.google.com/store/apps/details?id=com.kitabeapp';

export type MobileOS = 'ios' | 'android' | null;

export function getMobileOS(): MobileOS {
  if (typeof navigator === 'undefined') return null;
  if (/iPad|iPhone|iPod/.test(navigator.userAgent)) return 'ios';
  if (/Android/.test(navigator.userAgent)) return 'android';
  return null;
}

/**
 * Android: uygulama yüklüyse bulunulan sayfayı uygulamada açar, değilse Play Store'a gider.
 * iOS: App Store sayfası (yüklüyse orada "Aç" yazar). kitabe:// denemek, uygulaması olmayan
 * iPhone'da Safari'nin "adres geçersiz" uyarısını çıkarıyordu.
 */
export function openApp(os: Exclude<MobileOS, null>): void {
  if (os === 'ios') {
    window.location.href = APP_STORE_URL;
    return;
  }
  const path = window.location.pathname.replace(/^\/+/, '');
  const fallback = encodeURIComponent(PLAY_STORE_URL);
  window.location.href = `intent://${path}#Intent;scheme=kitabe;package=com.kitabeapp;S.browser_fallback_url=${fallback};end`;
}
