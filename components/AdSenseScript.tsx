import Script from 'next/script';
import { getAdClientId } from '@/lib/adsense';

/** AdSense Auto Ads + manuel birimler için global script; yalnızca reklam çerezine izin verilince yüklenir */
export function AdSenseScript() {
  const clientId = getAdClientId();
  if (!clientId) return null;

  return (
    <Script id="adsense-init" strategy="lazyOnload">
      {`
        window.kitabeCerez && window.kitabeCerez('reklam', function () {
          var src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${clientId}';
          if (document.querySelector('script[src="' + src + '"]')) return;
          var s = document.createElement('script');
          s.async = true;
          s.crossOrigin = 'anonymous';
          s.src = src;
          document.head.appendChild(s);
        });
      `}
    </Script>
  );
}
