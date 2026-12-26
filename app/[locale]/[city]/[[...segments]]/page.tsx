import { notFound, permanentRedirect } from 'next/navigation';
import type { Metadata } from 'next';
import { AdSlot } from '@/components/AdSlot';
import { SiteFooter } from '@/components/SiteFooter';
import {
  AppPromoBanner,
  ListingBreadcrumbs,
  ListingFilters,
  PlaceListingCard,
} from '@/components/ListingPage';
import {
  getCityFilterChips,
  getDistrictCategoryChips,
} from '@/lib/taxonomyChips';
import { buildListingJsonLd, buildListingMetadata } from '@/lib/listingSeo';
import { listingIntroParagraphs } from '@/lib/listingIntro';
import {
  buildListingPath,
  getListingAlternatePaths,
  getListingByFilter,
  isHubSegment,
  isHubDashSegment,
  listingRedirectTarget,
  listingTitle,
} from '@/lib/listings';
import { buildPlaceJsonLd, buildPlaceMetadata, serializeJsonLd } from '@/lib/seo';
import { PlaceDetailLayout } from '@/components/PlaceDetailLayout';
import { getPlaceRelated } from '@/lib/placeRelated';
import { featuredFirst } from '@/lib/featuredPlaces';
import {
  getPlaceIndex,
  resolvePlaceForDetail,
  canonicalPlacePath,
  LOCALES,
  type Locale,
} from '@/lib/places';
import { encodePathSegments } from '@/lib/detectLocale';

export const revalidate = 86400;
export const dynamicParams = true;

type PageProps = {
  params: Promise<{ locale: string; city: string; segments?: string[] }>;
};

/**
 * Detay sayfalarını build anında üretme stratejisi:
 * - Sunucu bypass anahtarı (SERVER_API_KEY / REVALIDATE_SECRET) VARSA: tüm
 *   sayfalar build'de üretilir. Anahtar X-Kitabe-Internal-Key olarak gider ve
 *   backend rate-limit'ini bypass eder → ~8500 sayfa 429 yemeden üretilir.
 * - Anahtar YOKSA: build sırasında API rate-limit'e (HTTP 429) takılıp build
 *   patlamasın diye on-demand ISR'ye düşeriz (dynamicParams=true + revalidate).
 *   Bu durumda sayfa yine "var": ilk istekte tam SSR HTML üretilip cache'lenir.
 * - PRERENDER_DETAILS=0 ile build-de üretimi elle kapatabilirsin.
 */
export async function generateStaticParams() {
  const serverKey = process.env.SERVER_API_KEY || process.env.REVALIDATE_SECRET;
  if (process.env.PRERENDER_DETAILS === '0' || !serverKey) {
    return [];
  }

  const index = await getPlaceIndex();
  const params: { locale: string; city: string; segments?: string[] }[] = [];

  for (const place of index) {
    for (const locale of LOCALES) {
      const full = place.slug?.[locale];
      if (!full) continue;
      // Arapça slug'lar NFD saklanıyor; statik sayfa anahtarını NFC'ye sabitle
      const [city, ...rest] = full.normalize('NFC').split('/');
      if (!city || rest.length === 0) continue;
      params.push({ locale, city, segments: rest });
    }
  }

  console.log(`[ISR] generateStaticParams (detail): ${params.length} sayfa`);
  return params;
}

const FIRST_GRID_COUNT = 8;

function listingGuideTitle(
  data: { labels: { city: string; district: string | null; category: string | null } },
  locale: Locale
): string {
  const { city, district, category } = data.labels;
  const place = district ?? city;
  const name = category ? `${place} ${category}` : place;
  if (locale === 'tr') return category ? `${name} Rehberi` : `${name} Gezi Rehberi`;
  if (locale === 'en') return category ? `${name} Guide` : `${name} Travel Guide`;
  if (locale === 'ru') return `Путеводитель: ${name}`;
  return `دليل ${name}`;
}

async function renderListing(
  locale: Locale,
  city: string,
  filterSegments: string[],
  requestedSegments: string[]
) {
  const data = await getListingByFilter(locale, city, filterSegments);
  if (!data) notFound();

  const redirectTo = listingRedirectTarget(data, city, requestedSegments);
  if (redirectTo) permanentRedirect(encodePathSegments(redirectTo));

  const jsonLd = buildListingJsonLd(data, locale);
  const heading = listingTitle(data, locale).replace(' | Kitabe', '');
  const introParagraphs = listingIntroParagraphs(data, locale);

  // İç-link çipleri: şehir sayfasında ilçe + kategori; ilçe sayfasında kategori.
  let chipDistricts: Awaited<ReturnType<typeof getCityFilterChips>>['districts'] = [];
  let chipCategories: Awaited<ReturnType<typeof getCityFilterChips>>['categories'] = [];
  if (data.kind === 'city') {
    const chips = await getCityFilterChips(locale, data.citySlug);
    chipDistricts = chips.districts;
    chipCategories = chips.categories;
  } else if (data.kind === 'district' && data.filter[0]) {
    chipCategories = await getDistrictCategoryChips(locale, data.citySlug, data.filter[0]);
  }

  const countLabel =
    locale === 'tr' ? 'yer' : locale === 'en' ? 'places' : locale === 'ru' ? 'мест' : 'مكان';

  const [lead, ...guideParagraphs] = introParagraphs;
  const guideTitle = listingGuideTitle(data, locale);
  const places = featuredFirst(data.places);
  const firstPlaces = places.slice(0, FIRST_GRID_COUNT);
  const restPlaces = places.slice(FIRST_GRID_COUNT);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />
      <div className="listing-page-shell">
        <div className="listing-page-layout">
          <aside className="listing-ad-left">
            <AdSlot position="left-sidebar" />
          </aside>

          <main className="listing-main-column">
            <ListingBreadcrumbs items={data.breadcrumb} />
            <header className="listing-header">
              <h1>{heading}</h1>
              {lead ? <p className="listing-lead">{lead}</p> : null}
              <p className="listing-subtitle">
                <span>
                  {data.total} {countLabel}
                </span>
                {guideParagraphs.length > 0 && (
                  <a href="#listing-guide" className="listing-guide-jump">
                    {guideTitle} ↓
                  </a>
                )}
              </p>
            </header>

            <ListingFilters
              locale={locale}
              districts={chipDistricts}
              categories={chipCategories}
            />

            <div className="listing-grid listing-grid--wide">
              {firstPlaces.map((place) => (
                <PlaceListingCard key={place.id} place={place} locale={locale} />
              ))}
            </div>
            <AdSlot position="in-content" />
            {restPlaces.length > 0 && (
              <div className="listing-grid listing-grid--wide">
                {restPlaces.map((place) => (
                  <PlaceListingCard key={place.id} place={place} locale={locale} />
                ))}
              </div>
            )}

            <AppPromoBanner locale={locale} />

            {guideParagraphs.length > 0 && (
              <section id="listing-guide" className="listing-guide" aria-labelledby="listing-guide-title">
                <h2 id="listing-guide-title">{guideTitle}</h2>
                {guideParagraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 48)}>{paragraph}</p>
                ))}
              </section>
            )}
            <AdSlot position="below-content" />
          </main>

          <aside className="listing-ad-right">
            <AdSlot position="sidebar" />
          </aside>
        </div>
        <SiteFooter locale={locale} />
      </div>
    </>
  );
}
async function renderDetail(locale: Locale, city: string, placeSlugParts: string[]) {
  const slug = placeSlugParts.join('/');
  const place = await resolvePlaceForDetail(locale, city, slug);
  if (!place) notFound();

  const canonical = canonicalPlacePath(place, locale);
  const requested = encodePathSegments(`/${locale}/${city}/${slug}`);
  if (canonical && canonical !== requested) {
    permanentRedirect(canonical);
  }

  const related = await getPlaceRelated(place, locale).catch(() => null);
  const jsonLd = buildPlaceJsonLd(place, locale, related?.breadcrumb);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />
      <PlaceDetailLayout place={place} locale={locale} related={related} />
    </>
  );
}
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale, city, segments = [] } = await params;
  if (!LOCALES.includes(locale as Locale)) return { title: 'Kitabe' };

  const loc = locale as Locale;
  const segs = segments ?? [];

  if (segs.length > 0 && isHubSegment(loc, segs[0])) {
    const data = await getListingByFilter(loc, city, segs.slice(1));
    if (!data) return { title: 'Kitabe' };
    return buildListingMetadata(data, loc, await getListingAlternatePaths(data));
  }

  if (segs.length === 1 && isHubDashSegment(loc, segs[0])) {
    const data = await getListingByFilter(loc, city, [segs[0]]);
    if (!data) return { title: 'Kitabe' };
    return buildListingMetadata(data, loc, await getListingAlternatePaths(data));
  }

  if (segs.length > 0) {
    const place = await resolvePlaceForDetail(loc, city, segs.join('/'));
    if (!place) return { title: 'Kitabe' };
    return buildPlaceMetadata(place, loc);
  }

  return { title: 'Kitabe' };
}

export default async function CitySegmentsPage({ params }: PageProps) {
  const { locale, city, segments = [] } = await params;

  if (!LOCALES.includes(locale as Locale)) notFound();

  const loc = locale as Locale;
  const segs = segments ?? [];

  if (segs.length > 0 && isHubSegment(loc, segs[0])) {
    return renderListing(loc, city, segs.slice(1), segs);
  }

  if (segs.length === 1 && isHubDashSegment(loc, segs[0])) {
    return renderListing(loc, city, [segs[0]], segs);
  }

  // Yalın şehir adresi (/tr/istanbul) ve eski dil değiştirici hatasından kalan /en/mugla/[object Object] şehrin listesine gider
  if (segs.length === 0 || /^(\[|%5B)object(%20| )Object(\]|%5D)$/i.test(segs[0] ?? '')) {
    const listing = await getListingByFilter(loc, city, []);
    if (listing) permanentRedirect(encodePathSegments(buildListingPath(loc, listing.citySlug)));
  }

  if (segs.length > 0) {
    return renderDetail(loc, city, segs);
  }

  notFound();
}
