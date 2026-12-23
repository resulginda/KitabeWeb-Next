/**
 * Cloudflare HTML'deki e-posta adreslerini gizlemek için değiştirir; React da farkı görüp
 * sayfayı tarayıcıda baştan çiziyordu (hata #418). `email_off` bu değişikliği kapatır.
 */
export function ContactEmail({ link = false }: { link?: boolean }) {
  const email = 'info@kitabe.org';
  const inner = link ? `<a href="mailto:${email}">${email}</a>` : email;
  return <span dangerouslySetInnerHTML={{ __html: `<!--email_off-->${inner}<!--/email_off-->` }} />;
}
