/** Remove common Arabic vowel marks, preserving hamza and other letters. */
export function stripDiacritics(text) {
  return String(text).replace(/[\u0610-\u061a\u064b-\u0652\u0670\u06d6-\u06dc\u06df-\u06e4\u06e7-\u06e8\u06ea-\u06ed]/gu, '');
}
/** Convert Arabic-Indic and Eastern Arabic-Indic digits to ASCII. */
export function toAsciiDigits(text) {
  return String(text).replace(/[٠-٩۰-۹]/gu, c => String(c.codePointAt(0) - (c >= '۰' ? 0x06f0 : 0x0660)));
}
/** Normalize text for approximate search, not for display or exact matching. */
export function normalizeArabic(text, { foldTaMarbuta = false, foldAlifMaqsura = true } = {}) {
  let result = toAsciiDigits(stripDiacritics(String(text).normalize('NFC')))
    .replace(/ـ/gu, '').replace(/[أإآٱ]/gu, 'ا');
  if (foldAlifMaqsura) result = result.replace(/ى/gu, 'ي');
  if (foldTaMarbuta) result = result.replace(/ة/gu, 'ه');
  return result.replace(/\s+/gu, ' ').trim();
}
/** Tokenize Arabic, Latin and other Unicode letters and numbers. */
export function tokenize(text, options = {}) {
  return normalizeArabic(text, options).match(/[\p{L}\p{N}][\p{L}\p{N}\p{M}]*/gu) ?? [];
}
/** Approximate literal substring match, with optional whole-word matching. */
export function matchesArabic(text, query, { wholeWord = false, ...options } = {}) {
  const haystack = normalizeArabic(text, options).toLowerCase();
  const needle = normalizeArabic(query, options).toLowerCase();
  if (!needle) return false;
  if (!wholeWord) return haystack.includes(needle);
  const terms = tokenize(needle);
  const words = tokenize(haystack);
  return terms.length > 0 && words.some((_, i) => terms.every((term, j) => words[i + j] === term));
}
/** Count words and report the frequency of normalized tokens. */
export function wordFrequency(text, options = {}) {
  const counts = new Map();
  for (const word of tokenize(text, options)) {
    const key = word.toLowerCase();
    counts.set(key, (counts.get(key) ?? 0) + 1);
  }
  return [...counts].map(([word, count]) => ({ word, count })).sort((a, b) => b.count - a.count || a.word.localeCompare(b.word, 'ar'));
}
