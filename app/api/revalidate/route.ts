import { timingSafeEqual } from 'crypto';
import { revalidatePath, revalidateTag } from 'next/cache';
import { NextRequest, NextResponse } from 'next/server';
import { ALL_LISTINGS_TAG, cityTagFromPath } from '@/lib/cacheTags';

function secretMatches(given: unknown, expected: string): boolean {
  if (typeof given !== 'string') return false;
  const a = Buffer.from(given);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}

/** Next önbellek etiketleri URL'nin yüzde-kodlu pathname'inden üretilir; Kiril/Arap yollar ancak kodlu hâliyle eşleşir. */
function pathVariants(path: string): string[] {
  let decoded = path;
  try {
    decoded = decodeURI(path);
  } catch {
    // geçersiz % dizisi: olduğu gibi kullan
  }
  const variants = new Set<string>([path]);
  for (const form of [decoded.normalize('NFC'), decoded.normalize('NFD')]) {
    variants.add(form);
    variants.add(encodeURI(form));
  }
  return [...variants];
}

const MAX_BODY_BYTES = 1024 * 1024;

/** Gizli anahtar gövdede geldiği için gövde, anahtar doğrulanmadan okunuyor: boyutu sınırlı */
async function readBody(req: NextRequest): Promise<string | null> {
  if (!req.body) return '';
  const decoder = new TextDecoder();
  let text = '';
  let size = 0;
  const reader = req.body.getReader();
  for (;;) {
    const { done, value } = await reader.read();
    if (done) return text + decoder.decode();
    size += value.byteLength;
    if (size > MAX_BODY_BYTES) {
      await reader.cancel();
      return null;
    }
    text += decoder.decode(value, { stream: true });
  }
}

export async function POST(req: NextRequest) {
  const expected = process.env.REVALIDATE_SECRET;
  if (!expected) {
    return NextResponse.json({ message: 'Revalidation disabled' }, { status: 503 });
  }

  let body: {
    secret?: unknown;
    paths?: unknown;
    tag?: unknown;
    purgeSitemap?: unknown;
  };
  const raw = await readBody(req);
  if (raw === null) return NextResponse.json({ message: 'Body too large' }, { status: 413 });
  try {
    body = JSON.parse(raw) ?? {};
  } catch {
    return NextResponse.json({ message: 'Invalid body' }, { status: 400 });
  }

  if (!secretMatches(body.secret, expected)) {
    return NextResponse.json({ message: 'Invalid secret' }, { status: 401 });
  }

  const tag = typeof body.tag === 'string' ? body.tag : undefined;
  const paths = Array.isArray(body.paths)
    ? body.paths.filter((p): p is string => typeof p === 'string' && p.startsWith('/'))
    : undefined;
  const purgeSitemap = body.purgeSitemap === true;

  if (tag) revalidateTag(tag);
  // Yer ve liste sayfaları şehir etiketiyle yenilenir. revalidatePath o sayfanın büyük liste dizinini de
  // baştan çektirir, ortak etiket ise 18 bin sayfanın hepsini yeniden ürettirirdi.
  const cityTags = new Set<string>();
  for (const p of paths ?? []) {
    const city = cityTagFromPath(p);
    if (city) cityTags.add(city);
    else for (const variant of pathVariants(p)) revalidatePath(variant);
  }
  for (const t of cityTags) revalidateTag(t);
  if (!tag && !paths?.length) revalidateTag(ALL_LISTINGS_TAG);

  revalidateTag('places-index');
  if (purgeSitemap) {
    revalidatePath('/sitemap.xml');
  }

  return NextResponse.json({ revalidated: true, paths, tag, purgeSitemap });
}
