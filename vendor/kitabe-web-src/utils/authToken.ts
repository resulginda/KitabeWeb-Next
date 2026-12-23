/**
 * Web: auth token localStorage key (backend JWT)
 */
export const AUTH_TOKEN_KEY = 'kitabe_auth_token';

export function getStoredToken(): string | null {
  if (typeof window === 'undefined') return null;
  try {
    return localStorage.getItem(AUTH_TOKEN_KEY);
  } catch {
    return null;
  }
}

export function setStoredToken(token: string): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(AUTH_TOKEN_KEY, token);
  } catch (e) {
    console.warn('authToken setStoredToken:', e);
  }
}

export function clearStoredToken(): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.removeItem(AUTH_TOKEN_KEY);
  } catch {}
}

/** Çıkışta silinir: sonraki kullanıcı öncekinin rotasını veya bildirim taslağını görmesin */
export const PERSONAL_DATA_CLEARED = 'kitabe:personal-data-cleared';

export function clearPersonalData(): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.removeItem('kitabe_route');
    localStorage.removeItem('kitabe_admin_push_draft_v1');
  } catch {}
  window.dispatchEvent(new Event(PERSONAL_DATA_CLEARED));
}
