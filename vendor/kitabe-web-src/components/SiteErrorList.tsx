import { useState } from 'react';

type Edit = { field: 'story' | 'description'; lang: string; old: string; new: string };
export type SiteError = {
  place: string;
  wrong: string;
  right: string;
  url: string;
  fix?: { edits: Edit[]; missing: string[]; appliedAt?: string };
};

type Props = {
  errors: SiteError[];
  request: (path: string) => Promise<unknown>;
  onChange: () => Promise<void>;
};

/** Araştırmanın site metninde bulduğu yanlışlar: öneri al, eski ve yeni halini gör, onayla */
export function SiteErrorList({ errors, request, onChange }: Props) {
  const [busy, setBusy] = useState<number | null>(null);
  const [failed, setFailed] = useState<{ index: number; message: string } | null>(null);
  const open = errors.filter((e) => !e.fix?.appliedAt).length;

  const run = async (index: number, action: 'suggest' | 'apply') => {
    if (action === 'apply' && !window.confirm(`${errors[index].place} metni sitede ve uygulamada değiştirilsin mi?`)) return;
    setBusy(index);
    setFailed(null);
    try {
      await request(`/${index}/${action}`);
      await onChange();
    } catch (e) {
      setFailed({ index, message: e instanceof Error ? e.message : 'İşlem yapılamadı.' });
    } finally {
      setBusy(null);
    }
  };

  return (
    <details>
      <summary>
        Site metinlerinde yanlış olabilecek bilgiler ({open > 0 ? `${open} düzeltilmedi` : 'hepsi düzeltildi'})
      </summary>
      {errors.map((e, i) => (
        <div key={i} className="kb-site-error">
          <strong>{e.place}</strong>
          <span>
            Yanlış: {e.wrong}
            <br />
            Doğrusu: {e.right} (<a href={e.url} target="_blank" rel="noreferrer">kaynağı aç</a>)
          </span>
          {e.fix && !e.fix.appliedAt ? (
            <>
              {e.fix.edits.map((edit, n) => (
                <span key={n} dir="auto">
                  <b>{edit.lang.toUpperCase()}</b> <del>{edit.old}</del>
                  <br />
                  <ins>{edit.new}</ins>
                </span>
              ))}
              {e.fix.missing.length > 0 ? (
                <span>Bu dillerde aynı yanlış bulunamadı: {e.fix.missing.map((l) => l.toUpperCase()).join(', ')}</span>
              ) : null}
            </>
          ) : null}
          {failed?.index === i ? <span className="kb-video-error" role="alert">{failed.message}</span> : null}
          {e.fix?.appliedAt ? (
            <span className="kb-video-badge is-ok">Düzeltildi</span>
          ) : (
            <div className="kb-video-actions">
              {e.fix ? (
                <button type="button" disabled={busy !== null} onClick={() => void run(i, 'apply')}>
                  Onayla ve sitede değiştir
                </button>
              ) : null}
              <button type="button" disabled={busy !== null} onClick={() => void run(i, 'suggest')}>
                {busy === i ? 'Bekleyin…' : e.fix ? 'Başka öneri hazırla' : 'Düzelt'}
              </button>
            </div>
          )}
        </div>
      ))}
    </details>
  );
}
