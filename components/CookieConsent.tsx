'use client';

import { useEffect, useRef, useState } from 'react';
import { clearTrackingCookies, type CookieChoice } from '@/lib/cookieConsent';

const COPY = {
  tr: {
    title: 'Çerez tercihiniz',
    text: 'Sitenin çalışması için gereken çerezler her zaman açıktır. İzin verirseniz ziyaretleri ölçmek ve reklam göstermek için de çerez kullanırız.',
    accept: 'Kabul et', reject: 'Reddet', settings: 'Ayarlar', save: 'Seçimi kaydet', privacy: 'Gizlilik politikası',
    necessary: 'Zorunlu', necessaryText: 'Dil seçimi, oturum ve bu tercihin saklanması. Kapatılamaz.',
    measure: 'Ölçüm', measureText: 'Google Analytics: hangi sayfaların okunduğunu anlamamızı sağlar.',
    ads: 'Reklam', adsText: 'Google AdSense ve Meta Pixel: reklam gösterir ve reklamların sonucunu ölçer.',
  },
  en: {
    title: 'Your cookie choice',
    text: 'Cookies the site needs to work are always on. With your permission we also use cookies to measure visits and show ads.',
    accept: 'Accept', reject: 'Reject', settings: 'Settings', save: 'Save choice', privacy: 'Privacy policy',
    necessary: 'Necessary', necessaryText: 'Language, sign-in and remembering this choice. Cannot be turned off.',
    measure: 'Measurement', measureText: 'Google Analytics: helps us understand which pages are read.',
    ads: 'Advertising', adsText: 'Google AdSense and Meta Pixel: show ads and measure how they perform.',
  },
  ru: {
    title: 'Настройка файлов cookie',
    text: 'Файлы cookie, необходимые для работы сайта, включены всегда. С вашего согласия мы также используем их для статистики посещений и показа рекламы.',
    accept: 'Принять', reject: 'Отклонить', settings: 'Настройки', save: 'Сохранить выбор', privacy: 'Политика конфиденциальности',
    necessary: 'Необходимые', necessaryText: 'Язык, вход в аккаунт и сохранение этого выбора. Отключить нельзя.',
    measure: 'Статистика', measureText: 'Google Analytics: помогает понять, какие страницы читают.',
    ads: 'Реклама', adsText: 'Google AdSense и Meta Pixel: показ рекламы и оценка её результатов.',
  },
  ar: {
    title: 'اختيارك لملفات تعريف الارتباط',
    text: 'الملفات اللازمة لعمل الموقع مفعّلة دائماً. وبإذنك نستخدم أيضاً ملفات لقياس الزيارات وعرض الإعلانات.',
    accept: 'قبول', reject: 'رفض', settings: 'الإعدادات', save: 'حفظ الاختيار', privacy: 'سياسة الخصوصية',
    necessary: 'ضرورية', necessaryText: 'اللغة وتسجيل الدخول وحفظ هذا الاختيار. لا يمكن إيقافها.',
    measure: 'القياس', measureText: 'Google Analytics: يساعدنا على معرفة الصفحات المقروءة.',
    ads: 'الإعلانات', adsText: 'Google AdSense وMeta Pixel: لعرض الإعلانات وقياس نتائجها.',
  },
};

type ConsentLocale = keyof typeof COPY;

type ConsentWindow = Window & {
  kitabeCerezOku?: () => CookieChoice | null;
  kitabeCerezYaz?: (choice: CookieChoice) => void;
};

function pageLocale(): ConsentLocale {
  const [first, second] = window.location.pathname.split('/').filter(Boolean);
  const found = [first, second, document.documentElement.lang].find((v) => !!v && v in COPY);
  return (found as ConsentLocale) ?? 'tr';
}

/** İlk ziyarette açılır; sonra [data-cerez-ayar] taşıyan herhangi bir düğmeyle yeniden açılır. */
export function CookieConsent() {
  const [locale, setLocale] = useState<ConsentLocale | null>(null);
  const [details, setDetails] = useState(false);
  const [choice, setChoice] = useState<CookieChoice>({ olcum: false, reklam: false });

  useEffect(() => {
    if (!(window as ConsentWindow).kitabeCerezOku?.()) setLocale(pageLocale());
    const onClick = (event: MouseEvent) => {
      if (!(event.target as Element | null)?.closest?.('[data-cerez-ayar]')) return;
      const saved = (window as ConsentWindow).kitabeCerezOku?.();
      setChoice({ olcum: !!saved?.olcum, reklam: !!saved?.reklam });
      setDetails(true);
      setLocale(pageLocale());
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  // Uygulama bandı pencerenin altında kalmasın diye yüksekliği CSS'e bildirilir
  const box = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const root = document.documentElement.style;
    const observer = new ResizeObserver(() => root.setProperty('--cerez-yukseklik', `${el.offsetHeight}px`));
    observer.observe(el);
    return () => {
      observer.disconnect();
      root.removeProperty('--cerez-yukseklik');
    };
  }, [locale]);

  if (!locale) return null;
  const t = COPY[locale];

  const save = (next: CookieChoice) => {
    const before = (window as ConsentWindow).kitabeCerezOku?.();
    (window as ConsentWindow).kitabeCerezYaz?.(next);
    setLocale(null);
    setDetails(false);
    // Yüklenmiş bir araç geri çekilemez; izni geri alınca sayfayı onsuz yeniden aç
    if ((before?.olcum && !next.olcum) || (before?.reklam && !next.reklam)) {
      clearTrackingCookies();
      window.location.reload();
    }
  };

  return (
    <section ref={box} className="cookie-consent" role="dialog" aria-label={t.title} lang={locale} dir={locale === 'ar' ? 'rtl' : 'ltr'}>
      <div className="cookie-consent-inner">
        <div className="cookie-consent-text">
          <strong>{t.title}</strong>
          <p>
            {t.text} <a href={`/legal/${locale}/privacy`}>{t.privacy}</a>
          </p>
        </div>
        {details && (
          <div className="cookie-consent-options">
            <label>
              <input type="checkbox" checked disabled />
              <span><b>{t.necessary}</b> {t.necessaryText}</span>
            </label>
            <label>
              <input type="checkbox" checked={choice.olcum} onChange={(e) => setChoice({ ...choice, olcum: e.target.checked })} />
              <span><b>{t.measure}</b> {t.measureText}</span>
            </label>
            <label>
              <input type="checkbox" checked={choice.reklam} onChange={(e) => setChoice({ ...choice, reklam: e.target.checked })} />
              <span><b>{t.ads}</b> {t.adsText}</span>
            </label>
          </div>
        )}
        <div className="cookie-consent-actions">
          <button type="button" onClick={() => save({ olcum: true, reklam: true })}>{t.accept}</button>
          <button type="button" onClick={() => save({ olcum: false, reklam: false })}>{t.reject}</button>
          {details ? (
            <button type="button" className="is-quiet" onClick={() => save(choice)}>{t.save}</button>
          ) : (
            <button type="button" className="is-quiet" onClick={() => setDetails(true)}>{t.settings}</button>
          )}
        </div>
      </div>
    </section>
  );
}
