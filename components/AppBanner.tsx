'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { trackEvent } from '@/lib/analytics';
import { getMobileOS, openApp, type MobileOS } from '@/lib/appLinks';

const STORAGE_KEY = 'kitabe_app_banner_dismissed';

const COPY = {
  tr: { text: 'Yakındaki yerleri haritada gör · Ücretsiz', open: 'Uygulamada aç', get: 'Uygulamayı indir', close: 'Kapat' },
  en: { text: 'See nearby places on the map · Free', open: 'Open in app', get: 'Get the app', close: 'Close' },
  ru: { text: 'Места рядом на карте · Бесплатно', open: 'Открыть', get: 'Скачать', close: 'Закрыть' },
  ar: { text: 'شاهد الأماكن القريبة على الخريطة · مجاناً', open: 'افتح في التطبيق', get: 'حمّل التطبيق', close: 'إغلاق' },
};

type BannerLocale = keyof typeof COPY;

function isBannerLocale(value: string | undefined): value is BannerLocale {
  return !!value && value in COPY;
}

/** /en/..., /legal/en/...; dil taşımayan SPA adreslerinde sayfanın kendi dili */
function pageLocale(): BannerLocale {
  const [first, second] = window.location.pathname.split('/').filter(Boolean);
  const candidate = [first, second, document.documentElement.lang].find(isBannerLocale);
  return candidate ?? 'tr';
}

export default function AppBanner() {
  const [os, setOs] = useState<MobileOS>(null);
  const [locale, setLocale] = useState<BannerLocale>('tr');

  useEffect(() => {
    // /app zaten mağaza düğmelerini gösteriyor
    if (window.location.pathname === '/app' || sessionStorage.getItem(STORAGE_KEY)) return;
    setLocale(pageLocale());
    setOs(getMobileOS());
  }, []);

  if (!os) return null;
  const t = COPY[locale];

  return (
    <aside
      className="app-banner"
      aria-label="Kitabe"
      lang={locale}
      dir={locale === 'ar' ? 'rtl' : 'ltr'}
    >
      <button
        className="app-banner-close"
        onClick={() => {
          sessionStorage.setItem(STORAGE_KEY, '1');
          setOs(null);
        }}
        aria-label={t.close}
        type="button"
      >
        ✕
      </button>

      <Image
        src="/icon.png"
        alt=""
        width={48}
        height={48}
        className="app-banner-icon"
        priority={false}
      />

      <div className="app-banner-text">
        <strong>Kitabe</strong>
        <span>{t.text}</span>
      </div>

      <button
        className="app-banner-btn"
        onClick={() => {
          trackEvent('app_store_click', { store: os, location: 'banner' });
          openApp(os);
        }}
        type="button"
      >
        {os === 'android' ? t.open : t.get}
      </button>
    </aside>
  );
}
