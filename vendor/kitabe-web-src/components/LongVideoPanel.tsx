import { useCallback, useEffect, useState } from 'react';
import { videoErrorText } from '../utils/videoErrorText';
import { SiteErrorList, type SiteError } from './SiteErrorList';

type LongVideo = {
  id: string;
  city: string;
  lang?: 'tr' | 'ru';
  status: 'producing' | 'review' | 'approved' | 'publishing' | 'published' | 'failed' | 'publish_failed' | 'rejected';
  waitsForMorning?: boolean;
  note: string | null;
  error: string | null;
  uncertain: boolean;
  createdAt: string;
  publishedAt: string | null;
  watchUrl: string | null;
  previewUrl: string | null;
  title: string | null;
  description: string | null;
  durationSec: number | null;
  script: string | null;
  warnings: { place: string; sentence: string; why: string }[];
  siteErrors: SiteError[];
};

type Api = (path: string, init?: RequestInit) => Promise<{ data?: unknown }>;

const STATUS: Record<LongVideo['status'], [string, 'ok' | 'bad' | 'busy' | 'idle']> = {
  producing: ['Hazırlanıyor…', 'busy'],
  review: ['Onayınızı bekliyor', 'busy'],
  approved: ['Paylaşım sırada', 'busy'],
  publishing: ['Paylaşılıyor…', 'busy'],
  published: ['Paylaşıldı', 'ok'],
  failed: ['Hazırlanamadı', 'bad'],
  publish_failed: ['Paylaşım hatası', 'bad'],
  rejected: ['Reddedildi', 'idle'],
};
const POLL_MS = 30000;

/** Haftalık uzun YouTube videosu: izle, onayla, düzelttir veya reddet */
export function LongVideoPanel({ api }: { api: Api }) {
  const [videos, setVideos] = useState<LongVideo[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [notes, setNotes] = useState<Record<string, string>>({});

  const load = useCallback(async () => {
    try {
      setVideos((await api('/long')).data as LongVideo[]);
      setError(null);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Haftalık videolar alınamadı.');
    }
  }, [api]);

  useEffect(() => {
    void load();
    const timer = window.setInterval(() => void load(), POLL_MS);
    return () => window.clearInterval(timer);
  }, [load]);

  const send = async (path: string, question: string, body?: object) => {
    if (!window.confirm(question)) return;
    setBusy(true);
    try {
      await api(`/long${path}`, { method: 'POST', body: JSON.stringify(body ?? {}) });
      await load();
    } catch (e) {
      setError(e instanceof Error ? e.message : 'İşlem yapılamadı.');
    } finally {
      setBusy(false);
    }
  };

  const shown = (videos ?? []).filter((v) => v.status !== 'rejected');
  const producing = shown.some((v) => v.status === 'producing');
  /** Aynı şehrin daha yeni bir Rusça videosu varsa yeniden istenmez */
  const hasRussian = (v: LongVideo) => shown.some((r) => r.lang === 'ru' && r.city === v.city && r.createdAt > v.createdAt);
  const label = (v: LongVideo) => (v.lang === 'ru' ? `${v.city} (Rusça)` : v.city);

  return (
    <section className="kb-video-slot" aria-label="Haftalık uzun video">
      <h2>
        Haftalık uzun video <small>Her cuma 17.30'da hazırlanır, siz onaylamadan yayınlanmaz</small>
      </h2>
      {error ? <p className="kb-fb-error" role="alert">{error}</p> : null}
      {videos && !producing ? (
        <div className="kb-video-actions">
          <button
            type="button"
            disabled={busy}
            onClick={() => void send('/start', 'Sıradaki şehir için uzun video şimdi hazırlansın mı? Bu sırada günlük videolar bekler. 21.10 ile 08.00 arasında başlatırsanız video sabahı bekler.')}
          >
            Şimdi yeni video hazırla
          </button>
        </div>
      ) : null}
      {shown.map((v) => (
        <article key={v.id} className="kb-video-card kb-long-video">
          <strong>{v.title || label(v)}</strong>
          <div className="kb-video-badges">
            <span className="kb-video-badge is-idle">{v.lang === 'ru' ? 'Rusça' : 'Türkçe'}</span>
            <span className={`kb-video-badge is-${STATUS[v.status][1]}`}>{v.waitsForMorning ? "Sırada, 08.00'de başlayacak" : STATUS[v.status][0]}</span>
            {v.durationSec ? (
              <span className="kb-video-badge is-idle">
                {Math.floor(v.durationSec / 60)} dk {v.durationSec % 60} sn
              </span>
            ) : null}
          </div>
          {v.note ? <p>İstediğiniz düzeltme: {v.note}</p> : null}
          {v.error ? (
            <div className="kb-video-error">
              {v.status === 'failed' ? 'Video hazırlanamadı.' : videoErrorText(v.error)}
              <details>
                <summary>Teknik ayrıntı</summary>
                {v.error}
              </details>
            </div>
          ) : null}
          {v.previewUrl && v.status !== 'published' ? (
            <video src={v.previewUrl} controls playsInline preload="metadata" className="kb-long-video-player" />
          ) : null}
          {v.warnings.length > 0 && v.status === 'review' ? (
            <div className="kb-video-error">
              Kaynağı bulunamayan cümleler var, onaylamadan önce kontrol edin:
              <ul>
                {v.warnings.map((w, i) => (
                  <li key={i}>{w.place}: “{w.sentence}” ({w.why})</li>
                ))}
              </ul>
            </div>
          ) : null}
          {v.siteErrors.length > 0 ? (
            <SiteErrorList errors={v.siteErrors} request={(path) => api(`/long/${v.id}/site-errors${path}`, { method: 'POST' })} onChange={load} />
          ) : null}
          {v.script ? (
            <details>
              <summary>Okunan metin</summary>
              <p className="kb-long-video-text">{v.script}</p>
            </details>
          ) : null}
          {v.description ? (
            <details>
              <summary>YouTube açıklaması ve kaynaklar</summary>
              <p className="kb-long-video-text">{v.description}</p>
            </details>
          ) : null}
          {v.status === 'review' ? (
            <textarea
              rows={2}
              maxLength={1000}
              aria-label="Düzeltme isteği"
              placeholder="Metinde değişmesini istediğiniz bir şey varsa yazın"
              value={notes[v.id] ?? ''}
              onChange={(e) => setNotes((n) => ({ ...n, [v.id]: e.target.value }))}
            />
          ) : null}
          <div className="kb-video-actions">
            {v.watchUrl ? <a href={v.watchUrl} target="_blank" rel="noreferrer">YouTube'da aç</a> : null}
            {v.status === 'review' || v.status === 'publish_failed' ? (
              <button
                type="button"
                disabled={busy}
                onClick={() =>
                  void send(
                    `/${v.id}/approve`,
                    `${label(v)} videosu YouTube'da herkese açık paylaşılsın mı?${
                      v.uncertain ? '\n\nDİKKAT: Önceki deneme yarıda kaldı, video yayınlanmış olabilir. Önce kanalı kontrol edin.' : ''
                    }`
                  )
                }
              >
                {v.status === 'review' ? 'Onayla ve paylaş' : 'Yeniden paylaş'}
              </button>
            ) : null}
            {(v.status === 'review' || v.status === 'failed') && !producing ? (
              <button
                type="button"
                disabled={busy}
                onClick={() => {
                  const note = (notes[v.id] ?? '').trim();
                  void send(
                    `/${v.id}/redo`,
                    note ? 'Metin isteğinize göre düzeltilip video yeniden hazırlansın mı?' : `${label(v)} videosu baştan hazırlansın mı? Yerler ve metin değişebilir.`,
                    { note }
                  );
                }}
              >
                {(notes[v.id] ?? '').trim() ? 'Düzelt ve yeniden hazırla' : 'Baştan hazırla'}
              </button>
            ) : null}
            {v.lang === 'tr' && ['approved', 'publishing', 'published'].includes(v.status) && !producing && !hasRussian(v) ? (
              <button
                type="button"
                disabled={busy}
                onClick={() => void send(`/${v.id}/translate`, `${v.city} videosunun Rusçası hazırlansın mı? En çok 1 dolar harcanır. Siz onaylamadan yayınlanmaz. 21.10 ile 08.00 arasında başlatırsanız sabahı bekler.`)}
              >
                Rusçasını hazırla
              </button>
            ) : null}
            {['review', 'failed', 'publish_failed'].includes(v.status) ? (
              <button type="button" disabled={busy} onClick={() => void send(`/${v.id}/reject`, `${label(v)} videosu listeden kaldırılsın mı? Paylaşılmaz.`)}>
                Reddet
              </button>
            ) : null}
          </div>
        </article>
      ))}
      {videos && shown.length === 0 ? <p>Henüz haftalık video hazırlanmadı.</p> : null}
    </section>
  );
}
