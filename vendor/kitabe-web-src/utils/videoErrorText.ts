/**
 * Üretim/paylaşım hatalarını (YouTube, Meta ve render servisinin ham metni) yöneticinin
 * anlayacağı bir açıklamaya çevirir. Sıra önemli: özel hatalar geneldekilerden önce gelir.
 */
const META_CODE = (codes: string) => new RegExp(`"code":\\s*(?:${codes})\\b`);

const RULES: [RegExp, string][] = [
  [/iptal edildi/i, 'Üretimi siz iptal ettiniz. İsterseniz yeniden üretebilirsiniz.'],
  [
    /uploadLimitExceeded/i,
    'Bu YouTube kanalı günlük video yükleme sınırını doldurmuş. Yaklaşık 24 saat sonra "Yeniden paylaş"a basın.',
  ],
  [
    /quotaExceeded|dailyLimitExceeded/i,
    "YouTube'un günlük işlem kotası dolmuş. Kota her gün sabah saatlerinde yenilenir, sonra yeniden paylaşın.",
  ],
  [
    /invalid_grant|invalid_token|authError|Invalid Credentials|unauthorized_client|OAuthException.*session|access token/i,
    "Hesabın bağlantı izni sona ermiş. n8n'de bu hesabı yeniden bağlayın, sonra yeniden paylaşın.",
  ],
  [META_CODE('190'), "Hesabın bağlantı izni sona ermiş. n8n'de bu hesabı yeniden bağlayın, sonra yeniden paylaşın."],
  [/2207042/, 'Bu Instagram hesabı günlük gönderi sınırını doldurmuş. Yarın yeniden paylaşın.'],
  [
    META_CODE('4|9|17|32|613'),
    'Kısa sürede çok fazla işlem yapıldığı için hesap sınıra takılmış. Birkaç saat bekleyip yeniden paylaşın.',
  ],
  [META_CODE('368'), 'Facebook/Instagram bu hesabın paylaşım yapmasını geçici olarak durdurmuş. Hesaptaki uyarıları kontrol edin.'],
  [META_CODE('10|200|403'), 'Bu hesapta paylaşım yapma izni yok. Hesabın izinlerini kontrol edin.'],
  [META_CODE('1|2'), 'Facebook/Instagram tarafında geçici bir sorun olmuş.'],
  [/fotoğraf yok/i, 'Bu yerin fotoğrafı yok, video üretilemedi. Yere fotoğraf ekleyip yeniden üretin.'],
  [/story\/description yok/i, 'Bu yerin tanıtım metni yok, video üretilemedi. Metin ekleyip yeniden üretin.'],
  [/tts|Seslendirme/i, 'Seslendirme yapılamadı. Biraz bekleyip yeniden üretin.'],
  [/not_found|\b404\b|ENOENT/i, 'Video dosyası bulunamadı. Videoyu yeniden üretip sonra paylaşın.'],
  [/timed? ?out|ETIMEDOUT|ECONNABORTED|aborted/i, 'Karşı taraf zamanında cevap vermedi. Biraz bekleyip yeniden deneyin.'],
  [
    /ECONNREFUSED|ECONNRESET|ENOTFOUND|EAI_AGAIN|socket hang up|fetch failed|\b50[234]\b/i,
    'Sunucuya bağlanılamadı. Biraz bekleyip yeniden deneyin.',
  ],
  [/ffmpeg|exit \d+/i, 'Video birleştirilirken hata oluştu. Yeniden üretmeyi deneyin.'],
];

const UNCERTAIN = 'Video yayınlanmış olabilir. İki kez paylaşmamak için önce hesabı kontrol edin.';

export function videoErrorText(raw: string): string {
  const uncertain = raw.startsWith('belirsiz:');
  const known = RULES.find(([pattern]) => pattern.test(raw))?.[1];
  const text = known ?? 'Beklenmeyen bir hata oluştu.';
  return uncertain ? `${text} ${UNCERTAIN}` : text;
}
