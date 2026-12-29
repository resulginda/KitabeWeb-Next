'use client';

import { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react';
import { trackEvent } from '@/lib/analytics';
import { matchesSearch, searchFold } from '@/lib/searchFold';

type Kind = 0 | 1 | 2 | 3;
type RawEntry = [Kind, string, string, string, number, string?];
type Entry = { kind: Kind; name: string; sub: string; href: string; count: number; foldedName: string; hay: string; joined: string };

type Labels = { city: string; district: string; category: string; place: string; empty: string; loading: string };

const KIND_WEIGHT: Record<Kind, number> = { 0: 400, 1: 250, 2: 200, 3: 100 };
const MAX_RESULTS = 8;
const API = process.env.NEXT_PUBLIC_API_URL ?? 'https://api.kitabe.org';
/** Yazmaya bu kadar ara verilince arama bitmiş sayılır */
const MISS_DELAY_MS = 1500;

const reportedMisses = new Set<string>();

/** Sonuç vermeyen aramayı yönetici ekranına bildirir; kimin aradığı gönderilmez. */
function reportMiss(query: string, locale: string) {
  const text = query.trim().slice(0, 60);
  const key = text.toLocaleLowerCase();
  if (text.length < 3 || reportedMisses.has(key)) return;
  reportedMisses.add(key);
  fetch(`${API}/api/analytics/search-miss`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ query: text, lang: locale, source: 'web' }),
    keepalive: true,
  }).catch(() => {});
}

const indexCache = new Map<string, Promise<Entry[]>>();

function loadIndex(locale: string): Promise<Entry[]> {
  let pending = indexCache.get(locale);
  if (!pending) {
    pending = fetch(`/api/search-index/${locale}`)
      .then((res) => (res.ok ? res.json() : []))
      .then((rows: RawEntry[]) =>
        rows.map(([kind, name, sub, href, count, alt]) => {
          const foldedName = searchFold(name);
          return {
            kind, name, sub, href, count, foldedName,
            hay: `${foldedName} ${searchFold(sub)} ${searchFold(alt ?? '')}`,
            joined: `${foldedName}|${searchFold(alt ?? '')}`.replace(/ /g, ''),
          };
        })
      )
      .catch(() => {
        indexCache.delete(locale);
        return [];
      });
    indexCache.set(locale, pending);
  }
  return pending;
}

function search(entries: Entry[], query: string): Entry[] {
  const folded = searchFold(query);
  if (!folded) return [];
  const tokens = folded.split(' ');
  const scored: { entry: Entry; score: number }[] = [];
  for (const entry of entries) {
    if (!matchesSearch(entry.hay, entry.joined, folded)) continue;
    let score = KIND_WEIGHT[entry.kind] + Math.min(entry.count, 99);
    if (tokens.includes(entry.foldedName)) score += 500;
    else if (entry.foldedName.startsWith(tokens[0])) score += 300;
    else if (entry.foldedName.includes(` ${tokens[0]}`)) score += 150;
    scored.push({ entry, score });
  }
  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, MAX_RESULTS).map((s) => s.entry);
}

export function HubSearch({
  locale,
  placeholder,
  buttonLabel,
  labels,
}: {
  locale: string;
  placeholder: string;
  buttonLabel: string;
  labels: Labels;
}) {
  const listId = useId();
  const [query, setQuery] = useState('');
  const [entries, setEntries] = useState<Entry[] | null>(null);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const blurTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const ensureIndex = useCallback(() => {
    if (entries) return;
    loadIndex(locale).then(setEntries);
  }, [entries, locale]);

  const results = useMemo(() => (entries ? search(entries, query) : []), [entries, query]);

  useEffect(() => setActive(-1), [query]);
  useEffect(() => {
    // Liste yüklenemediyse (boş) arama eksik yer göstermez
    if (!entries?.length || results.length > 0) return;
    const timer = setTimeout(() => reportMiss(query, locale), MISS_DELAY_MS);
    return () => clearTimeout(timer);
  }, [entries, results, query, locale]);
  useEffect(() => () => {
    if (blurTimer.current) clearTimeout(blurTimer.current);
  }, []);

  const kindLabel = (kind: Kind) =>
    kind === 0 ? labels.city : kind === 1 ? labels.district : kind === 2 ? labels.category : labels.place;

  /** Sonuçsuz aramalar da ölçülür: hangi yerlerin eksik olduğunu gösterir. */
  const trackSearch = (entry: Entry | undefined) => {
    if (!entries || !query.trim()) return;
    trackEvent('search', {
      search_term: query.trim().slice(0, 60),
      search_result: entry?.name ?? 'none',
    });
  };

  const go = (entry: Entry | undefined) => {
    trackSearch(entry);
    if (entry) window.location.assign(entry.href);
  };

  const showPanel = open && query.trim().length > 0;

  return (
    <form
      className="hub-search"
      role="search"
      onSubmit={(e) => {
        e.preventDefault();
        go(results[active >= 0 ? active : 0]);
      }}
    >
      <input
        type="search"
        value={query}
        placeholder={placeholder}
        aria-label={placeholder}
        autoComplete="off"
        role="combobox"
        aria-expanded={showPanel}
        aria-controls={listId}
        aria-autocomplete="list"
        aria-activedescendant={active >= 0 ? `${listId}-${active}` : undefined}
        onFocus={() => {
          ensureIndex();
          setOpen(true);
        }}
        onBlur={() => {
          blurTimer.current = setTimeout(() => setOpen(false), 150);
        }}
        onChange={(e) => {
          ensureIndex();
          setQuery(e.target.value);
          setOpen(true);
        }}
        onKeyDown={(e) => {
          if (e.key === 'ArrowDown') {
            e.preventDefault();
            setActive((i) => Math.min(i + 1, results.length - 1));
          } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            setActive((i) => Math.max(i - 1, -1));
          } else if (e.key === 'Escape') {
            setOpen(false);
          }
        }}
      />
      <button type="submit" className="hub-search-button">
        {buttonLabel}
      </button>

      {showPanel ? (
        <div className="hub-search-panel">
          {!entries ? (
            <p className="hub-search-empty">{labels.loading}</p>
          ) : results.length === 0 ? (
            <p className="hub-search-empty">{labels.empty}</p>
          ) : (
            <ul id={listId} role="listbox" className="hub-search-results">
              {results.map((entry, i) => (
                <li
                  key={`${entry.kind}-${entry.href}`}
                  id={`${listId}-${i}`}
                  role="option"
                  aria-selected={i === active}
                  className={i === active ? 'is-active' : undefined}
                >
                  <a href={entry.href} onMouseDown={(e) => e.preventDefault()} onClick={() => {
                      trackSearch(entry);
                      setOpen(false);
                    }}>
                    <span className={`hub-search-kind hub-search-kind--${entry.kind}`}>{kindLabel(entry.kind)}</span>
                    <span className="hub-search-text">
                      <span className="hub-search-name">{entry.name}</span>
                      {entry.sub ? <span className="hub-search-sub">{entry.sub}</span> : null}
                    </span>
                    {entry.count > 0 ? <span className="hub-search-count">{entry.count}</span> : null}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      ) : null}
    </form>
  );
}
