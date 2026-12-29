import type { PhotoCredit } from '../types/place';

const LABEL: Record<string, string> = { tr: 'Fotoğraf', en: 'Photo', ru: 'Фото', ar: 'الصورة' };
const fileOf = (url: string) => url.split(/[?#]/)[0].split('/').pop() || '';

/** CC lisanslı fotoğrafların eser sahibi; yalnızca sayfada gösterilen fotoğraflar yazılır */
export function PhotoCredits({ credits, photos, locale }: { credits?: PhotoCredit[]; photos: string[]; locale: string }) {
  const shown = new Set(photos.map(fileOf));
  const list = (Array.isArray(credits) ? credits : []).filter((c) => c?.author && c.url && shown.has(fileOf(c.url)));
  if (!list.length) return null;
  return (
    <p className="kb-photo-credits">
      {LABEL[locale] || LABEL.en}:{' '}
      {list.map((c, i) => {
        const text = [c.author, c.license].filter(Boolean).join(', ');
        return (
          <span key={c.url}>
            {i > 0 ? ' · ' : ''}
            {c.source?.startsWith('https://') ? (
              <a href={c.source} target="_blank" rel="noopener noreferrer nofollow" dir="auto">{text}</a>
            ) : (
              <bdi>{text}</bdi>
            )}
          </span>
        );
      })}
    </p>
  );
}
