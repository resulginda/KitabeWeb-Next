import Script from 'next/script';

const WEBSITE_ID = process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID ?? '10c69709-aea4-4ffb-b7be-e61ff127a081';

/**
 * Kendi sunucumuzdaki ziyaretçi paneli: istatistik.kitabe.org (Umami).
 * Çerez kullanmaz ve IP saklamaz; bu yüzden çerez iznini beklemez.
 * Adresteki token vb. gitmesin diye yalnızca kampanya etiketleri gönderilir.
 * Kayıtlar ilk dokunma, kaydırma, fare hareketi veya tuşa kadar bekletilir: sıradan
 * Chrome gibi görünen botlar sayfayı açıp hiçbir şey yapmadan çıkıyor, onlar sayılmaz.
 */
export function UmamiAnalytics() {
  // id "umami" olmamalı: tarayıcı o etiketi window.umami yapar, sayaç da kendini kuramaz
  return (
    <Script id="umami-loader" strategy="lazyOnload">
      {`
        (function () {
          try {
            try { if (localStorage.getItem('kitabe_ga_optout') === '1') return; } catch (e) {}
            if (navigator.webdriver || !/(^|\\.)kitabe\\.org$/.test(location.hostname)) return;
            var temiz = function (adres) {
              if (!adres) return adres;
              var u = new URL(adres, location.origin);
              if (u.hostname !== location.hostname) return u.origin + u.pathname;
              var kalan = new URLSearchParams();
              u.searchParams.forEach(function (v, k) {
                if (/^(utm_[a-z_]+|gclid|gbraid|wbraid|fbclid)$/.test(k)) kalan.append(k, v);
              });
              var qs = kalan.toString();
              return u.pathname + (qs ? '?' + qs : '');
            };
            var hareket = new Promise(function (tamam) {
              if (navigator.userActivation && navigator.userActivation.hasBeenActive) return tamam();
              var turler = ['pointerdown', 'pointermove', 'touchstart', 'wheel', 'keydown'];
              var bitir = function (e) {
                if (!e.isTrusted) return;
                turler.forEach(function (t) { removeEventListener(t, bitir, true); });
                tamam();
              };
              turler.forEach(function (t) { addEventListener(t, bitir, { capture: true, passive: true }); });
            });
            window.kitabeUmami = function (tur, veri) {
              if (/^\\/(reset-password|verify-email)/.test(location.pathname)) return false;
              try { if (localStorage.getItem('kitabe_ga_optout') === '1') return false; } catch (e) {}
              veri.url = temiz(veri.url);
              veri.referrer = temiz(veri.referrer);
              return hareket.then(function () { return veri; });
            };
            var s = document.createElement('script');
            s.async = true;
            s.src = 'https://istatistik.kitabe.org/script.js';
            s.setAttribute('data-website-id', '${WEBSITE_ID}');
            s.setAttribute('data-before-send', 'kitabeUmami');
            document.head.appendChild(s);
          } catch (e) {}
        })();
      `}
    </Script>
  );
}
