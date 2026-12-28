/** API'deki backend/utils/placeSearch.js ile aynı harf kuralları: aksan, tire, kesme işareti, ё/й ve Arapça hemze fark etmez. */
const LETTERS: Record<string, string> = {
  ı: 'i', ğ: 'g', ü: 'u', ş: 's', ö: 'o', ç: 'c', ى: 'ي', ة: 'ه', ٱ: 'ا',
};

export function searchFold(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\p{M}\u0640'’‘`]/gu, '')
    .replace(/[ığüşöçىةٱ]/g, (c) => LETTERS[c])
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim();
}

/** Aranan kelimelerin hepsi metinde geçiyor mu; "göbekli tepe" bitişik yazılmış "Göbeklitepe"yi de bulur */
export function matchesSearch(hay: string, joinedName: string, foldedQuery: string): boolean {
  if (!foldedQuery) return false;
  return foldedQuery.split(' ').every((t) => hay.includes(t)) || joinedName.includes(foldedQuery.replace(/ /g, ''));
}
