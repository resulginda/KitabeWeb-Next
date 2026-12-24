import { useCallback, useEffect, useRef, useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../contexts/AuthContext';
import { API_BASE_URL } from '../config/api';
import { PageShell, PageEmpty } from '../components/PageShell';
import { videoErrorText } from '../utils/videoErrorText';
import { LongVideoPanel } from '../components/LongVideoPanel';

type Platform = 'youtube' | 'instagram' | 'facebook';
type RenderStatus = 'ready' | 'rendering' | 'waiting' | 'missing' | 'failed' | 'interrupted';
type PublishStatus = 'success' | 'dry_run' | 'waiting' | 'queued' | 'publishing' | 'missed' | 'failed';
type Action = 'regenerate' | 'republish';

type VideoItem = {
  key: string;
  platform: Platform;
  lang: string;
  slotHour: number;
  placeId: string | null;
  placeName: string | null;
  city: string | null;
  render: RenderStatus;
  renderError: string | null;
  publish: PublishStatus;
  publishError: string | null;
  publishUncertain: boolean;
  postedAt: string | null;
  videoUrl: string | null;
  watchUrl: string | null;
  canRegenerate: boolean;
  /** Sırada bekleyen yeniden üretimin numarası; yoksa iptal edilemez */
  cancelRunId?: string | null;
  canRepublish: boolean;
};

/** Render servisinin o an ürettiği video */
type CurrentRender = {
  placeId: string | null;
  placeName: string | null;
  lang: string;
  platform: Platform | 'uzun';
  startedAt: string;
  percent: number;
  stage: string;
};

type Board = {
  date: string;
  hasPicks: boolean;
  /** Bütün günlerde sırada bekleyen yeniden üretimler */
  waitingRenders?: number;
  /** Gece üretimi sürüyor: sıradakiler 08:00'den sonra başlar */
  nightProduction?: boolean;
  render: { reachable: boolean; busy?: boolean; queueLength?: number; current?: CurrentRender | null };
  summary: {
    videos: number;
    shares: number;
    ready: number;
    rendering: number;
    sharing: number;
    renderProblems: number;
    published: number;
    publishProblems: number;
  };
  items: VideoItem[];
};

type Tone = 'ok' | 'bad' | 'busy' | 'idle';

const RENDER_LABEL: Record<RenderStatus, [string, Tone]> = {
  ready: ['Video hazır', 'ok'],
  rendering: ['Üretiliyor…', 'busy'],
  waiting: ['Üretim bekliyor', 'idle'],
  missing: ['Üretilmedi', 'bad'],
  failed: ['Üretim hatası', 'bad'],
  interrupted: ['Üretim yarıda kaldı', 'bad'],
};

const PUBLISH_LABEL: Record<PublishStatus, [string, Tone]> = {
  success: ['Paylaşıldı', 'ok'],
  dry_run: ['Deneme (dry-run)', 'idle'],
  waiting: ['Paylaşım bekliyor', 'idle'],
  queued: ['Paylaşım sırada', 'busy'],
  publishing: ['Paylaşılıyor…', 'busy'],
  missed: ['Paylaşılmadı', 'bad'],
  failed: ['Paylaşım hatası', 'bad'],
};

const PLATFORM_LABEL: Record<Platform, string> = {
  youtube: 'YouTube',
  instagram: 'Instagram',
  facebook: 'Facebook',
};
const NEEDS_RENDER: RenderStatus[] = ['missing', 'failed', 'interrupted'];
const POLL_MS = 10000;

function istanbulToday() {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Istanbul' }).format(new Date());
}

function shiftDate(date: string, days: number) {
  const d = new Date(`${date}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

function Badge({ label, tone }: { label: string; tone: Tone }) {
  return <span className={`kb-video-badge is-${tone}`}>{label}</span>;
}

function minutesSince(iso: string) {
  return Math.max(0, Math.floor((Date.now() - new Date(iso).getTime()) / 60000));
}

export default function AdminVideosPage() {
  const { t } = useTranslation();
  const { kullanici, yukleniyor, getToken } = useAuth();
  const isAdmin = kullanici?.rol === 'admin';
  const [date, setDate] = useState(istanbulToday);
  const [platform, setPlatform] = useState<Platform>('youtube');
  const [board, setBoard] = useState<Board | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  const [preview, setPreview] = useState<VideoItem | null>(null);
  const [previewFailed, setPreviewFailed] = useState(false);
  const requestId = useRef(0);

  const api = useCallback(
    async (path: string, init: RequestInit = {}) => {
      const token = await getToken();
      if (!token) throw new Error('Oturum bulunamadı.');
      const res = await fetch(`${API_BASE_URL}/api/admin/videos${path}`, {
        ...init,
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      });
      const body = await res.json().catch(() => ({}));
      if (!res.ok || !body.success) throw new Error(body.message || `İstek başarısız (${res.status})`);
      return body;
    },
    [getToken]
  );

  const load = useCallback(async () => {
    // Gün hızlı değiştirilirse eski yanıt yenisinin üzerine yazmasın
    const id = ++requestId.current;
    try {
      const body = await api(`?date=${date}`);
      if (id !== requestId.current) return;
      setBoard(body.data as Board);
      setError(null);
    } catch (e) {
      if (id === requestId.current) setError(e instanceof Error ? e.message : 'Video durumu alınamadı.');
    }
  }, [api, date]);

  useEffect(() => {
    if (!isAdmin) return;
    setBoard(null);
    void load();
  }, [isAdmin, load]);

  const current = board?.render.current ?? null;
  const inProgress =
    board?.render.busy === true || (board?.summary.rendering ?? 0) + (board?.summary.sharing ?? 0) > 0;
  useEffect(() => {
    if (!inProgress) return;
    const timer = window.setInterval(() => void load(), POLL_MS);
    return () => window.clearInterval(timer);
  }, [inProgress, load]);

  const changeDate = (next: string) => {
    if (!next) return;
    setNotice(null);
    setDate(next);
  };

  const run = async (action: Action, items: VideoItem[]) => {
    const what =
      items.length === 1
        ? `${PLATFORM_LABEL[items[0].platform]} ${items[0].lang.toUpperCase()} ${items[0].slotHour}:00 videosu`
        : `${items.length} video`;
    const warning = items.some((i) => i.publishUncertain)
      ? '\n\nDİKKAT: Önceki denemenin sonucu belirsiz, video yayınlanmış olabilir. İki kez paylaşmamak için önce kanalı/hesabı kontrol edin.'
      : '';
    const text =
      action === 'regenerate'
        ? `${what} yeniden üretilsin mi?${items.length > 1 ? ' Videolar sırayla üretilir, uzun sürebilir.' : ''}`
        : `${what} herkese açık olarak paylaşılsın mı?${warning}`;
    if (!window.confirm(text)) return;
    setSending(true);
    setNotice(null);
    setError(null);
    try {
      const body = await api(`/${action}`, {
        method: 'POST',
        body: JSON.stringify({
          date,
          items: items.map(({ platform: p, lang, slotHour }) => ({ platform: p, lang, slotHour })),
        }),
      });
      setNotice(
        (action === 'regenerate'
          ? `${body.queued} video üretim sırasına alındı.`
          : `${body.queued} video paylaşım sırasına alındı. n8n en geç 15 dakika içinde paylaşır.`) +
          (body.skipped ? ` ${body.skipped} video atlandı (durumu değişmiş).` : '')
      );
      await load();
    } catch (e) {
      setError(e instanceof Error ? e.message : 'İşlem başlatılamadı.');
    } finally {
      setSending(false);
    }
  };

  const cancel = async (runId: string | null) => {
    const text = runId
      ? 'Sıradaki bu videonun yeniden üretimi iptal edilsin mi?'
      : `Bütün günlerde sırada bekleyen ${board?.waitingRenders} yeniden üretim iptal edilsin mi? Gece üretimi etkilenmez.`;
    if (!window.confirm(text)) return;
    setSending(true);
    setNotice(null);
    setError(null);
    try {
      const body = await api('/cancel', {
        method: 'POST',
        body: JSON.stringify(runId ? { runIds: [runId] } : { all: true }),
      });
      setNotice(
        body.cancelled > 0
          ? `${body.cancelled} yeniden üretim iptal edildi.`
          : 'İptal edilemedi: üretim başlamış veya bitmiş.'
      );
      await load();
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Üretim iptal edilemedi.');
    } finally {
      setSending(false);
    }
  };

  // Sayfa yenilenince oturum yüklenmeden /account'a atma
  if (yukleniyor) return null;
  if (!isAdmin) return <Navigate to="/account" replace />;

  const visible = (board?.items ?? []).filter((i) => i.platform === platform);
  const slots = [...new Set(visible.map((i) => i.slotHour))];
  const isCurrent = (i: VideoItem) =>
    current !== null &&
    i.render !== 'ready' &&
    i.placeId === current.placeId &&
    i.lang === current.lang &&
    i.platform === current.platform;
  const renderBadge = (i: VideoItem): [string, Tone] => {
    if (isCurrent(i)) return [`Üretiliyor %${current?.percent}`, 'busy'];
    if (current && i.render === 'rendering') return ['Üretim sırada', 'busy'];
    return RENDER_LABEL[i.render];
  };
  const waiting = (board?.items ?? []).filter(
    (i) => i.platform !== 'facebook' && ['waiting', 'rendering'].includes(i.render) && !isCurrent(i)
  ).length;
  const missing = (board?.items ?? []).filter((i) => i.canRegenerate && NEEDS_RENDER.includes(i.render));
  // Sonucu belirsiz olanlar tek tek, kontrol edilerek paylaşılmalı
  const unshared = visible.filter((i) => i.canRepublish && !i.publishUncertain);

  return (
    <PageShell title={t('account.videoManagement', 'Video Yönetimi')} backTo="/admin-hub" className="kb-page-wide">
      <div className="kb-fb-bar">
        <div className="kb-fb-chips">
          <button type="button" className="kb-fb-chip" aria-label="Önceki gün" onClick={() => changeDate(shiftDate(date, -1))}>
            ‹
          </button>
          <input
            type="date"
            className="kb-video-date"
            aria-label="Gün"
            value={date}
            onChange={(e) => changeDate(e.target.value)}
          />
          <button type="button" className="kb-fb-chip" aria-label="Sonraki gün" onClick={() => changeDate(shiftDate(date, 1))}>
            ›
          </button>
        </div>
        <div className="kb-fb-chips">
          {(Object.keys(PLATFORM_LABEL) as Platform[]).map((p) => (
            <button
              key={p}
              type="button"
              className={`kb-fb-chip${platform === p ? ' is-active' : ''}`}
              aria-pressed={platform === p}
              onClick={() => setPlatform(p)}
            >
              {PLATFORM_LABEL[p]}
            </button>
          ))}
        </div>
        <div className="kb-admin-toolbar kb-video-toolbar">
          <button type="button" onClick={() => void load()}>
            <span className="material-icons" style={{ fontSize: 18 }}>refresh</span>
            Yenile
          </button>
          {missing.length > 0 ? (
            <button type="button" disabled={sending} onClick={() => void run('regenerate', missing)}>
              <span className="material-icons" style={{ fontSize: 18 }}>movie</span>
              Eksikleri üret ({missing.length})
            </button>
          ) : null}
          {(board?.waitingRenders ?? 0) > 0 ? (
            <button type="button" disabled={sending} onClick={() => void cancel(null)}>
              <span className="material-icons" style={{ fontSize: 18 }}>close</span>
              Sıradakileri iptal et ({board?.waitingRenders})
            </button>
          ) : null}
          {unshared.length > 0 ? (
            <button type="button" disabled={sending} onClick={() => void run('republish', unshared)}>
              <span className="material-icons" style={{ fontSize: 18 }}>send</span>
              {PLATFORM_LABEL[platform]}: eksikleri paylaş ({unshared.length})
            </button>
          ) : null}
        </div>
      </div>

      {error ? <p className="kb-fb-error" role="alert">{error}</p> : null}
      {notice ? <p className="kb-video-notice" role="status">{notice}</p> : null}
      {board?.nightProduction && (board.waitingRenders ?? 0) > 0 ? (
        <p className="kb-video-notice" role="status">
          Gece üretimi sürüyor. Sıradaki {board.waitingRenders} yeniden üretim saat 08:00&apos;den sonra başlar.
        </p>
      ) : null}
      {!board && !error ? (
        <div className="kb-settings-loading">
          <div className="spinner" />
        </div>
      ) : null}

      {board ? (
        <>
          <div className="kb-video-summary">
            <Badge label={`Hazır ${board.summary.ready}/${board.summary.videos}`} tone="ok" />
            <Badge label={`Paylaşılan ${board.summary.published}/${board.summary.shares}`} tone="ok" />
            {board.summary.rendering > 0 ? <Badge label={`Üretilen ${board.summary.rendering}`} tone="busy" /> : null}
            {board.summary.sharing > 0 ? <Badge label={`Paylaşım sırasında ${board.summary.sharing}`} tone="busy" /> : null}
            {board.summary.renderProblems > 0 ? <Badge label={`Üretim sorunu ${board.summary.renderProblems}`} tone="bad" /> : null}
            {board.summary.publishProblems > 0 ? <Badge label={`Paylaşım sorunu ${board.summary.publishProblems}`} tone="bad" /> : null}
            <Badge
              label={!board.render.reachable ? 'Render servisi: ulaşılamıyor' : board.render.busy ? 'Render servisi: çalışıyor' : 'Render servisi: boşta'}
              tone={!board.render.reachable ? 'bad' : board.render.busy ? 'busy' : 'idle'}
            />
          </div>

          {current ? (
            <section className="kb-video-progress" aria-label="Şu an üretilen video">
              <div className="kb-video-progress-head">
                <strong>
                  Şu an üretiliyor: {current.placeName || 'Bilinmeyen yer'} · {current.platform === 'uzun' ? 'haftalık video' : `${PLATFORM_LABEL[current.platform]} ${current.lang.toUpperCase()}`}
                </strong>
                <strong>%{current.percent}</strong>
              </div>
              <progress max={100} value={current.percent} aria-label="Üretim ilerlemesi" />
              <p>
                {current.stage} · {minutesSince(current.startedAt)} dk'dır sürüyor · Bu gün için {board.summary.ready} video hazır,{' '}
                {waiting} video sırada
              </p>
            </section>
          ) : null}

          {!board.hasPicks ? (
            <PageEmpty
              icon="event_busy"
              title="Bu gün için yer seçilmemiş."
              subtitle="Yerleri her gece 00:05'te Daily Picks workflow'u seçer."
            />
          ) : null}

          {(board.hasPicks ? slots : []).map((slot) => {
            const rows = visible.filter((i) => i.slotHour === slot);
            return (
              <section key={slot} className="kb-video-slot">
                <h2>
                  {slot}:00 · {rows[0].placeName || '—'}
                  {rows[0].city ? <small> {rows[0].city}</small> : null}
                </h2>
                <div className="kb-video-grid">
                  {rows.map((item) => (
                    <article key={item.key} className="kb-video-card">
                      <strong>{item.lang.toUpperCase()}</strong>
                      <div className="kb-video-badges">
                        <Badge label={renderBadge(item)[0]} tone={renderBadge(item)[1]} />
                        <Badge label={PUBLISH_LABEL[item.publish][0]} tone={PUBLISH_LABEL[item.publish][1]} />
                      </div>
                      {[item.renderError, item.publishError].map((raw, i) =>
                        raw ? (
                          <div key={i} className="kb-video-error">
                            {videoErrorText(raw)}
                            <details>
                              <summary>Teknik ayrıntı</summary>
                              {raw}
                            </details>
                          </div>
                        ) : null
                      )}
                      <div className="kb-video-actions">
                        {item.watchUrl ? (
                          <a href={item.watchUrl} target="_blank" rel="noreferrer">Gönderiyi aç</a>
                        ) : null}
                        {item.videoUrl ? (
                          <button
                            type="button"
                            onClick={() => {
                              setPreviewFailed(false);
                              setPreview(item);
                            }}
                          >
                            İzle
                          </button>
                        ) : null}
                        {item.canRegenerate && item.render !== 'waiting' ? (
                          <button type="button" disabled={sending} onClick={() => void run('regenerate', [item])}>
                            Yeniden üret
                          </button>
                        ) : null}
                        {item.cancelRunId ? (
                          <button type="button" disabled={sending} onClick={() => void cancel(item.cancelRunId ?? null)}>
                            İptal et
                          </button>
                        ) : null}
                        {item.canRepublish ? (
                          <button type="button" disabled={sending} onClick={() => void run('republish', [item])}>
                            Yeniden paylaş
                          </button>
                        ) : null}
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            );
          })}
        </>
      ) : null}

      <LongVideoPanel api={api} />

      {preview ? (
        <div role="dialog" aria-label="Video önizleme" className="kb-settings-modal-overlay" onClick={() => setPreview(null)}>
          <div className="kb-settings-modal" onClick={(e) => e.stopPropagation()}>
            <h2>
              {preview.placeName} · {preview.lang.toUpperCase()}
            </h2>
            {previewFailed ? (
              <p>Video açılamadı. Sunucudaki videolar 7 gün sonra silinir.</p>
            ) : (
              <video
                src={preview.videoUrl ?? undefined}
                controls
                playsInline
                className="kb-video-player"
                onError={() => setPreviewFailed(true)}
              />
            )}
            <div className="kb-settings-modal-actions">
              <button type="button" className="kb-btn-save" onClick={() => setPreview(null)}>
                Kapat
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </PageShell>
  );
}
