type Gtag = (command: 'event', name: string, params?: Record<string, string>) => void;

/** GA4 olayı. gtag botlarda ve yönetici oturumunda yüklenmez; o zaman sessizce atlanır. */
export function trackEvent(name: string, params?: Record<string, string>): void {
  if (typeof window === 'undefined') return;
  (window as Window & { gtag?: Gtag }).gtag?.('event', name, params);
}
