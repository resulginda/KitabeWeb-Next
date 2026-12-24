/** Ziyaretçinin çerez tercihi. Kayıt yoksa henüz seçim yapılmamıştır: izin verilmemiş sayılır. */
export type CookieChoice = { olcum: boolean; reklam: boolean };

const STORAGE_KEY = 'kitabe_cerez';
const EVENT = 'kitabe:cerez';

/**
 * <head> içinde, her şeyden önce çalışır. Ölçüm ve reklam kodları `kitabeCerez(tur, fn)` ile beklemeye
 * alınır; fn yalnızca izin varsa (veya sonradan verilirse) bir kez çalışır.
 */
export const COOKIE_CONSENT_SCRIPT = `(function(){var m=null;function oku(){if(m)return m;try{return JSON.parse(localStorage.getItem('${STORAGE_KEY}'))}catch(e){return null}}
window.kitabeCerezOku=oku;
window.kitabeCerezYaz=function(k){m=k;try{localStorage.setItem('${STORAGE_KEY}',JSON.stringify(k))}catch(e){}document.documentElement.classList.toggle('reklam-izni',!!k.reklam);dispatchEvent(new Event('${EVENT}'))};
window.kitabeCerez=function(t,f){var k=oku();if(k&&k[t]){f();return}addEventListener('${EVENT}',function h(){var y=oku();if(y&&y[t]){removeEventListener('${EVENT}',h);f()}})};
var k=oku();if(k&&k.reklam)document.documentElement.classList.add('reklam-izni')})();`;

/** İzin geri alınınca ölçüm ve reklam araçlarının bu site için bıraktığı çerezleri siler. */
export function clearTrackingCookies(): void {
  for (const pair of document.cookie.split(';')) {
    const name = pair.split('=')[0].trim();
    if (!/^(_ga|_gid|_gat|_gcl|_fbp|_fbc|__gads|__gpi|__eoi)/.test(name)) continue;
    for (const domain of ['', '; domain=.kitabe.org']) {
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${domain}`;
    }
  }
}
