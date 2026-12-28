import { matchesSearch, searchFold } from '@/lib/searchFold';
import type { Place } from '../types/place';

const values = (v: unknown): string[] =>
  typeof v === 'string' ? [v] : v && typeof v === 'object' ? Object.values(v).filter((x): x is string => typeof x === 'string') : [];

type Entry = { names: string[]; hay: string; joined: string };
const cache = new WeakMap<Place, Entry>();

function entryOf(place: Place): Entry {
  let e = cache.get(place);
  if (!e) {
    const names = values(place.name).map(searchFold);
    const rest = [place.city, place.district, place.description].flatMap(values).map(searchFold);
    e = { names, hay: [...names, ...rest].join(' | '), joined: names.map((n) => n.replace(/ /g, '')).join(' | ') };
    cache.set(place, e);
  }
  return e;
}

/** Yerin adı, ili, ilçesi ve açıklamasında arar; aksan ve büyük/küçük harf farkı önemsizdir */
export function placeMatchesSearch(place: Place, query: string): boolean {
  const q = searchFold(query);
  if (!q) return true;
  const e = entryOf(place);
  return matchesSearch(e.hay, e.joined, q);
}

/** Eşleşen yerler; adı aranan sözle başlayanlar önce, adında kelime olarak geçenler sonra gelir */
export function searchPlaces(places: Place[], query: string): Place[] {
  const q = searchFold(query);
  if (!q) return places;
  const rank = (p: Place) => {
    const { names } = entryOf(p);
    if (names.some((n) => ` ${n} `.startsWith(` ${q} `))) return 0;
    if (names.some((n) => n.startsWith(q))) return 1;
    if (names.some((n) => ` ${n}`.includes(` ${q}`))) return 2;
    return names.some((n) => n.includes(q)) ? 3 : 4;
  };
  return places
    .filter((p) => placeMatchesSearch(p, query))
    .map((p) => ({ p, r: rank(p) }))
    .sort((a, b) => a.r - b.r)
    .map((x) => x.p);
}
