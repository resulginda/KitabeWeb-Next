'use client';

import { useEffect } from 'react';
import { trackEvent } from '@/lib/analytics';
import { getMobileOS, openApp } from '@/lib/appLinks';

/**
 * Uygulama bağlantıları tek yerden: telefonda /app tanıtım kartları ara sayfaya uğramadan
 * uygulamayı/mağazayı açar; mağaza tıklamaları GA4'e `app_store_click` olarak gider.
 * Kartlar hem SSR hem SPA tarafında olduğundan tıklama belge düzeyinde dinlenir.
 */
export function AppLinkHandler() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.('a');
      const href = link?.getAttribute('href');
      if (!href) return;

      if (href === '/app') {
        const os = getMobileOS();
        if (!os) return;
        e.preventDefault();
        trackEvent('app_store_click', { store: os, location: 'promo_card' });
        openApp(os);
      } else if (href.startsWith('https://apps.apple.com/')) {
        trackEvent('app_store_click', { store: 'ios', location: 'app_page' });
      } else if (href.startsWith('https://play.google.com/store/')) {
        trackEvent('app_store_click', { store: 'android', location: 'app_page' });
      }
    };
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, []);

  return null;
}
