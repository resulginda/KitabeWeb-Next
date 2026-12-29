import { cache } from 'react';
import { cityTag } from './cacheTags';
import { withLocalPlaceNames } from './cityNames';
import { encodePathSegments } from './detectLocale';
import { slugPathLookupVariants } from './turkishSlug';

const API = process.env.NEXT_PUBLIC_API_URL ?? 'https://api.kitabe.org';
/** Sunucu tarafı fetch — backend rate-limit bypass (REVALIDATE_SECRET ile aynı) */
const SERVER_KEY = process.env.SERVER_API_KEY || process.env.REVALIDATE_SECRET;

export const LOCALES = ['tr', 'en', 'ru', 'ar'] as const;
export type Locale = (typeof LOCALES)[number];

export type MultilingualText = {
  tr?: string;
  en?: string;
  ru?: string;
  ar?: string;
};

export type PlaceIndexEntry = {
  id: string;
  slug: Record<string, string>;
  updatedAt: string;
};

export type SeoPlace = {
  id: string;
  name: MultilingualText | string;
  city: MultilingualText | string;
  district: MultilingualText | string;
  category: unknown;
  description: MultilingualText | string;
  latitude: number;
  longitude: number;
  story?: MultilingualText | string;
  visitTips?: MultilingualText | string[] | Record<Locale, string[]>;
  period?: MultilingualText | string;
  isUnesco?: boolean;
  imageUrl?: string;
  thumbnailUrl?: string;
  photos?: unknown[];
  googlePhotos?: { url?: string; thumbUrl?: string; photo_reference?: string }[];
  photoCredits?: { url: string; author: string; license?: string; source?: string }[];
  listGalleryThumbs?: string[];
  slug: Record<string, string>;
  metaTitle?: MultilingualText;
  metaDescription?: MultilingualText;
  updatedAt?: string;
};

function apiHeaders(): HeadersInit {
  if (!SERVER_KEY) return {};
  return { 'X-Kitabe-Internal-Key': SERVER_KEY };
}

/**
 * API geçici olarak erişilemez (DNS, ağ, 5xx, 429). null yerine fırlatılır ki
 * ISR yenilemesi sağlam sayfayı 404 ile ezmesin; Next eski sayfayı sunmaya devam eder.
 */
export class ApiUnavailableError extends Error {
  constructor(message: string, options?: { cause?: unknown }) {
    super(message, options);
    this.name = 'ApiUnavailableError';
  }
}

export const RETRYABLE_STATUS = new Set([429, 500, 502, 503, 504]);

const IS_BUILD = process.env.NEXT_PHASE === 'phase-production-build';

/** Build'de tek bir ağ hatası tüm deploy'u düşürmesin; çalışırken fırlat. */
export function tolerateDuringBuild<T>(err: unknown, fallback: T): T {
  if (IS_BUILD) {
    console.warn('[api] build fallback:', err);
    return fallback;
  }
  throw err;
}

export async function fetchApi(url: string, init?: RequestInit): Promise<Response> {
  const maxAttempts = 4;
  let lastError: unknown;
  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    try {
      const res = await fetch(url, {
        ...init,
        headers: { ...apiHeaders(), ...(init?.headers ?? {}) },
      });
      if (!RETRYABLE_STATUS.has(res.status)) return res;
      lastError = new Error(`HTTP ${res.status}`);
    } catch (err) {
      lastError = err;
    }
    if (attempt < maxAttempts - 1) {
      await new Promise((r) => setTimeout(r, 1000 * 2 ** attempt));
    }
  }
  throw new ApiUnavailableError(`[places] API unavailable: ${url}`, { cause: lastError });
}

export function pickText(
  field: MultilingualText | string | undefined,
  locale: Locale,
  fallback = ''
): string {
  if (!field) return fallback;
  if (typeof field === 'string') return field;
  return field[locale] || field.tr || field.en || fallback;
}

export const getPlaceIndex = cache(async (): Promise<PlaceIndexEntry[]> => {
  try {
    const res = await fetchApi(`${API}/api/places/seo/index`, {
      next: { tags: ['places-index'], revalidate: 86400 },
    });
    if (!res.ok) throw new ApiUnavailableError(`[places] SEO index HTTP ${res.status}`);
    const json = await res.json();
    return (json.data ?? []).map((row: { id: string; slug: Record<string, string>; updatedAt: string }) => ({
      id: row.id,
      slug: row.slug ?? {},
      updatedAt: row.updatedAt,
    }));
  } catch (err) {
    return tolerateDuringBuild(err, []);
  }
});

function normalizeSlugSegment(value: string): string {
  const trimmed = value.trim();
  if (!trimmed) return trimmed;
  try {
    const decoded = decodeURIComponent(trimmed);
    return decoded.normalize('NFC');
  } catch {
    return trimmed.normalize('NFC');
  }
}

export const getPlaceBySlug = cache(async (
  locale: Locale,
  citySlug: string,
  placeSlug: string
): Promise<SeoPlace | null> => {
  const city = normalizeSlugSegment(citySlug);
  const slug = normalizeSlugSegment(placeSlug);

  // ".." kodlanmaz; API'de başka adrese kayardı. Aşırı uzun adres de gerçek bir sayfa değildir.
  if ([city, slug].some((s) => !s || s.length > 300 || /^\.+$/.test(s))) return null;

  const url = `${API}/api/places/by-slug/${locale}/${encodeURIComponent(city)}/${encodeURIComponent(slug)}`;
  const res = await fetchApi(url, { next: { tags: [cityTag(locale, city)], revalidate: 86400 } }).catch((err) =>
    tolerateDuringBuild(err, null)
  );
  if (!res || res.status === 404) return null;
  if (!res.ok) {
    console.warn(
      `[places] by-slug HTTP ${res.status}: ${url}`
    );
    return null;
  }
  const json = await res.json();
  return withLocalPlaceNames<SeoPlace | null>(json.data ?? null);
});

export const getPlaceById = cache(async (id: string): Promise<SeoPlace | null> => {
  if (!/^[\w-]{1,128}$/.test(id)) return null;
  const res = await fetchApi(`${API}/api/places/${id}`, {
    next: { tags: [`place:${id}`], revalidate: 86400 },
  }).catch((err) => tolerateDuringBuild(err, null));
  if (!res || res.status === 404) return null;
  if (!res.ok) {
    console.warn(`[places] by-id HTTP ${res.status}: ${id}`);
    return null;
  }
  const json = await res.json();
  return withLocalPlaceNames<SeoPlace | null>(json.data ?? null);
});

/** Kiril/Arap slug API eşleşmezse SEO index + id ile yedek çözüm */
export const resolvePlaceForDetail = cache(async (
  locale: Locale,
  citySlug: string,
  placeSlug: string
): Promise<SeoPlace | null> => {
  const place = await getPlaceBySlug(locale, citySlug, placeSlug);
  if (place) return place;

  const city = normalizeSlugSegment(citySlug);
  const slug = normalizeSlugSegment(placeSlug);
  const targetPath = `${city}/${slug}`;
  if (targetPath.length > 600) return null;

  const index = await getPlaceIndex();
  const pathVariants = new Set(
    slugPathLookupVariants(targetPath).map((p) => p.normalize('NFC'))
  );

  // Tam path + eski bal-kesir / ayd-n biçimleri (index NFD, hedef NFC)
  const entry = index.find((row) =>
    LOCALES.some((l) => {
      const s = row.slug[l];
      return s && pathVariants.has(s.normalize('NFC'));
    })
  );
  if (entry) return getPlaceById(entry.id);

  // Yer slug'ı doğru (veya eski ı→tire), şehir slug'ı yanlış
  const placeVariants = new Set(
    slugPathLookupVariants(slug).map((p) => p.normalize('NFC'))
  );
  const placeOnly = index.find((row) => {
    const path = row.slug[locale];
    if (!path) return false;
    const parts = path.normalize('NFC').split('/');
    return parts.length >= 2 && placeVariants.has(parts.slice(1).join('/'));
  });
  if (placeOnly) return getPlaceById(placeOnly.id);

  return null;
});

/** Kanonik detay path'i — redirect için */
export function canonicalPlacePath(place: SeoPlace, locale: Locale): string | null {
  const full = place.slug?.[locale];
  if (!full) return null;
  const [city, ...rest] = full.split('/');
  if (!city || rest.length === 0) return null;
  return encodePathSegments(`/${locale}/${city}/${rest.join('/')}`);
}

export function collectGalleryUrls(place: SeoPlace): string[] {
  const urls: string[] = [];
  const seen = new Set<string>();
  const add = (u?: string | null) => {
    if (!u || !u.startsWith('http') || seen.has(u)) return;
    seen.add(u);
    urls.push(u);
  };

  add(place.imageUrl);
  add(place.thumbnailUrl);

  if (Array.isArray(place.listGalleryThumbs)) {
    for (const u of place.listGalleryThumbs) add(u);
  }

  if (Array.isArray(place.photos)) {
    for (const p of place.photos) {
      if (typeof p === 'string') add(p);
      else if (p && typeof p === 'object') {
        const o = p as { url?: string; uri?: string };
        add(o.url || o.uri);
      }
    }
  }

  if (Array.isArray(place.googlePhotos)) {
    for (const g of place.googlePhotos) {
      if (g?.url) add(g.url);
      else if (g?.photo_reference) {
        add(`${API}/api/google/photo?reference=${encodeURIComponent(g.photo_reference)}`);
      }
    }
  }

  return urls;
}
