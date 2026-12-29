type AnalyticsWindow = Window & {
  gtag?: (command: 'event', name: string, params?: Record<string, string>) => void;
  umami?: { track: (name: string, data?: Record<string, string>) => void };
};

/** Olayı kendi panelimize (Umami) ve izin verildiyse GA4'e yollar. Yüklenmemiş araç sessizce atlanır; ölçüm hatası girişi bozmaz. */
export function trackEvent(name: string, params?: Record<string, string>): void {
  if (typeof window === 'undefined') return;
  const w = window as AnalyticsWindow;
  try {
    w.gtag?.('event', name, params);
    if (typeof w.umami?.track === 'function') w.umami.track(name, params);
  } catch (e) {
    console.warn('Ölçüm gönderilemedi:', e);
  }
}
