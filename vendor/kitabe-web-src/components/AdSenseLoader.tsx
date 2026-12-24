import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { getAdClientId, shouldShowPageAds } from '../lib/adsense';

/** AdSense Auto Ads + manuel birimler — yalnızca reklamlı sayfalarda */
export function AdSenseLoader() {
  const { pathname } = useLocation();

  useEffect(() => {
    const showAds = shouldShowPageAds(pathname);
    document.body.classList.toggle('kitabe-no-ads', !showAds);
    if (!showAds) return;

    const clientId = getAdClientId();
    if (!clientId) return;

    const src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${clientId}`;
    // Reklam çerezine izin verilince çalışır; izin gelene kadar sayfa değişmişse yüklenmez
    let left = false;
    (window as Window & { kitabeCerez?: (kind: string, run: () => void) => void }).kitabeCerez?.('reklam', () => {
      if (left || document.querySelector(`script[src="${src}"]`)) return;
      const script = document.createElement('script');
      script.src = src;
      script.async = true;
      script.crossOrigin = 'anonymous';
      document.head.appendChild(script);
    });
    return () => {
      left = true;
    };
  }, [pathname]);

  return null;
}
