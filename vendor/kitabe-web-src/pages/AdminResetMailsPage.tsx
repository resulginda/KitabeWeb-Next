import { useCallback, useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { PageShell, PageEmpty } from '../components/PageShell';
import { apiFetch } from '../utils/apiClient';

type ResetMailRow = {
  id: string;
  email: string;
  sent: boolean;
  usedAt: string | null;
  createdAt: string;
};

const time = (value: string) => new Date(value).toLocaleString('tr-TR');

function statusText(row: ResetMailRow) {
  if (!row.sent) return 'Gönderilemedi';
  return row.usedAt ? `Şifre değişti: ${time(row.usedAt)}` : 'Gönderildi, şifre henüz değişmedi';
}

export default function AdminResetMailsPage() {
  const { kullanici, yukleniyor } = useAuth();
  const [rows, setRows] = useState<ResetMailRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  const isAdmin = kullanici?.rol === 'admin';

  const fetchRows = useCallback(async () => {
    setLoading(true);
    try {
      const data = await (await apiFetch('/api/admin/reset-mails')).json();
      if (!data.success) throw new Error(data.message);
      setRows(data.data);
      setFailed(false);
    } catch {
      setFailed(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (isAdmin) void fetchRows();
  }, [isAdmin, fetchRows]);

  if (yukleniyor) return null;
  if (!isAdmin) return <Navigate to="/account" replace />;

  return (
    <PageShell title="Şifre Sıfırlama E-postaları" subtitle="Son 90 gün" backTo="/admin-hub" className="kb-page-wide">
      <div className="kb-admin-toolbar">
        <span style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>{rows.length} e-posta</span>
        <button type="button" onClick={() => void fetchRows()}>
          <span className="material-icons" style={{ fontSize: 18 }}>refresh</span>
          Yenile
        </button>
      </div>
      {loading ? (
        <div className="kb-settings-loading">
          <div className="spinner" />
        </div>
      ) : null}
      {!loading && failed ? <PageEmpty icon="error_outline" title="Liste alınamadı. Yenile'ye basarak tekrar dene." /> : null}
      {!loading && !failed && rows.length === 0 ? (
        <PageEmpty icon="mail_outline" title="Henüz şifre sıfırlama e-postası gönderilmedi." />
      ) : null}
      {rows.map((row) => (
        <div key={row.id} className="kb-admin-card">
          <div className="kb-admin-card-header">
            <strong>{row.email}</strong>
          </div>
          <div className="kb-admin-card-meta">{time(row.createdAt)}</div>
          <div className="kb-admin-card-meta">{statusText(row)}</div>
        </div>
      ))}
    </PageShell>
  );
}
