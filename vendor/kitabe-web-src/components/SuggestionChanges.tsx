/**
 * Önerinin gönderdiği bütün alanlar, bütün dilleriyle. Onaylayan kişi yayına girecek her şeyi görmeli.
 */
const LABELS: Record<string, string> = {
  name: 'Ad',
  city: 'İl',
  district: 'İlçe',
  category: 'Kategoriler',
  description: 'Açıklama',
  story: 'Hikâye',
  visitTips: 'Ziyaret İpuçları',
  period: 'Dönem',
  isUnesco: 'UNESCO',
  latitude: 'Enlem',
  longitude: 'Boylam',
};
const PHOTO_KEYS = ['imageUrl', 'thumbnailUrl', 'photos'];

type Line = { label: string; text: string };

/** İç içe değeri satırlara açar; dört dilde aynı olan metin tek satır olur */
function toLines(value: unknown, label = ''): Line[] {
  if (value === null || value === undefined || value === '') return [];
  if (typeof value === 'boolean') return [{ label, text: value ? 'Evet' : 'Hayır' }];
  if (typeof value !== 'object') return [{ label, text: String(value) }];
  if (Array.isArray(value)) return value.flatMap((v) => toLines(v, label));
  const values = Object.values(value);
  if (values.length > 1 && values.every((v) => JSON.stringify(v) === JSON.stringify(values[0]))) {
    return toLines(values[0], label);
  }
  return Object.entries(value).flatMap(([k, v]) => toLines(v, label ? `${label} ${k}` : k));
}

function photoUrls(changes: Record<string, unknown>): string[] {
  const all = [changes.imageUrl, changes.thumbnailUrl, ...(Array.isArray(changes.photos) ? changes.photos : [])];
  const urls = all.map((p) => (typeof p === 'string' ? p : p?.uri || p?.url));
  return [...new Set(urls.filter((u): u is string => typeof u === 'string' && /^https?:\/\//.test(u)))];
}

export function SuggestionChanges({ changes }: { changes: Record<string, unknown> | null | undefined }) {
  if (!changes) return null;
  const photos = photoUrls(changes);
  return (
    <div className="modal-details">
      {Object.entries(changes)
        .filter(([key]) => !PHOTO_KEYS.includes(key))
        .map(([key, value]) => {
          const lines = toLines(value);
          if (lines.length === 0) return null;
          return (
            <div key={key}>
              <strong>{LABELS[key] || key}:</strong>
              <ul>
                {lines.map((line, i) => (
                  <li key={i} style={{ whiteSpace: 'pre-wrap', overflowWrap: 'anywhere' }}>
                    {line.label && <b>{line.label}: </b>}
                    {line.text}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      <strong>Fotoğraflar ({photos.length}):</strong>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 8 }}>
        {photos.map((url) => (
          <a key={url} href={url} target="_blank" rel="noopener noreferrer">
            <img src={url} alt="" loading="lazy" style={{ width: 140, height: 105, objectFit: 'cover', borderRadius: 6 }} />
          </a>
        ))}
      </div>
    </div>
  );
}
