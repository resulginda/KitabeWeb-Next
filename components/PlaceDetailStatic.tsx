import { collectGalleryUrls, pickText, type Locale, type SeoPlace } from '@/lib/places';
import { pickArray } from '@/lib/placeText';
import { DETAIL_LABELS } from '@/lib/detailLabels';
import { PhotoGalleryClient } from '@/components/PhotoGalleryClient';
import { AdSlot } from '@/components/AdSlot';
import { isGooglePhotoUrl } from '@kitabe/utils/imageUtils';
import { PhotoCredits } from '@kitabe/components/PhotoCredits';

/** SSR — DetailPage ile aynı kb-detail-layout (flash önleme) */
export function PlaceDetailStatic({ place, locale }: { place: SeoPlace; locale: Locale }) {
  const labels = DETAIL_LABELS[locale];
  const name = pickText(place.name as never, locale);
  const city = pickText(place.city as never, locale);
  const district = pickText(place.district as never, locale);
  const description = pickText(place.description as never, locale);
  const story = place.story ? pickText(place.story as never, locale) : '';
  const period = place.period ? pickText(place.period as never, locale) : '';
  const visitTips = pickArray(place.visitTips, locale);
  const categories = pickArray(place.category, locale);
  const photos = collectGalleryUrls(place);
  const heroUrl = photos[0] ?? null;
  const galleryPhotos = heroUrl ? photos.slice(1) : photos;

  const appCopy: Record<Locale, { title: string; subtitle: string; cta: string }> = {
    tr: { title: 'Kitabe Mobil Uygulaması', subtitle: 'Yakınındaki yerleri haritada gör, rotanı oluştur. Ücretsiz.', cta: 'Uygulamayı İndir' },
    en: { title: 'Kitabe Mobile App', subtitle: 'See nearby places on the map and plan your route. Free.', cta: 'Get the App' },
    ru: { title: 'Мобильное приложение Kitabe', subtitle: 'Места рядом на карте и ваш маршрут. Бесплатно.', cta: 'Скачать' },
    ar: { title: 'تطبيق Kitabe', subtitle: 'شاهد الأماكن القريبة على الخريطة وخطط مسارك. مجاناً.', cta: 'حمّل التطبيق' },
  };
  const app = appCopy[locale] || appCopy.en;

  return (
    <div className="detail-page kb-detail-page" id="place-detail-static">
      <div className="kb-detail-layout">
        <aside className="kb-detail-sidebar">
          <h1 className="kb-detail-title">{name}</h1>
          <ul className="kb-kunye-list">
            {(city || district) && (
              <li>
                <span className="label">{locale === 'tr' ? 'Konum' : locale === 'en' ? 'Location' : locale === 'ru' ? 'Место' : 'الموقع'}</span>
                <span className="value">
                  {city}
                  {district ? `, ${district}` : ''}
                </span>
              </li>
            )}
            {period && (
              <li>
                <span className="label">{locale === 'tr' ? 'Dönem' : locale === 'en' ? 'Period' : locale === 'ru' ? 'Период' : 'الفترة'}</span>
                <span className="value">{period}</span>
              </li>
            )}
            {place.isUnesco && (
              <li>
                <span className="label">UNESCO</span>
                <span className="value">✓</span>
              </li>
            )}
          </ul>
          {categories.length > 0 && (
            <div className="kb-detail-chips">
              {categories.map((cat) => (
                <span key={cat} className="kb-detail-chip">
                  {cat}
                </span>
              ))}
            </div>
          )}
          <a href="/app" className="kb-detail-app-promo">
            <div className="kb-detail-app-promo-head">
              <span className="kb-detail-app-promo-icon" aria-hidden>
                <img src="/icon-180.png" alt="" width={40} height={40} decoding="async" />
              </span>
              <strong className="kb-detail-app-promo-title">{app.title}</strong>
            </div>
            <p className="kb-detail-app-promo-desc">{app.subtitle}</p>
            <span className="kb-detail-app-promo-cta">{app.cta} →</span>
          </a>
        </aside>

        <main className="kb-detail-main">
          {heroUrl ? (
            <div className="kb-detail-hero kb-detail-hero-main">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={heroUrl} alt={name} fetchPriority="high" />
              {isGooglePhotoUrl(heroUrl) ? (
                <span className="kb-google-attribution">Powered by Google</span>
              ) : null}
            </div>
          ) : null}
          <PhotoCredits credits={place.photoCredits} photos={photos} locale={locale} />

          {description && (
            <div className="kb-detail-section">
              <h2>
                <span className="material-icons" data-icon="description" aria-hidden />
                {labels.description}
              </h2>
              <p>{description}</p>
            </div>
          )}

          {story && (
            <div className="kb-detail-section">
              <h2>
                <span className="material-icons" data-icon="auto_stories" aria-hidden />
                {labels.story}
              </h2>
              <p>{story}</p>
            </div>
          )}

          {visitTips.length > 0 && (
            <div className="kb-detail-section">
              <h2>
                <span className="material-icons" data-icon="tips_and_updates" aria-hidden />
                {labels.visitTips}
              </h2>
              <ul>
                {visitTips.map((tip) => (
                  <li key={tip}>{tip}</li>
                ))}
              </ul>
            </div>
          )}

          <AdSlot position="in-content" />
        </main>

        <aside className="kb-detail-gallery">
          <div className="kb-detail-section" style={{ padding: 'var(--gap-md)' }}>
            <h2 style={{ margin: '0 0 var(--gap-sm)', fontSize: '0.9375rem' }}>
              <span className="material-icons" data-icon="photo_library" aria-hidden />
              {labels.photos}
            </h2>
            <PhotoGalleryClient
              photos={galleryPhotos}
              altPrefix={name}
              emptyText={labels.noPhotosYet}
            />
            {galleryPhotos.some(isGooglePhotoUrl) ? (
              <span className="kb-google-attribution kb-google-attribution-inline">
                Powered by Google
              </span>
            ) : null}
          </div>
        </aside>
      </div>
    </div>
  );
}
