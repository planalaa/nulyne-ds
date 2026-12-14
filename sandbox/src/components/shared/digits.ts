// Digits rule (rules.md, Mustafa #23, 13 Dec): Latin 0–9 for every number in Arabic and English UI.
// Typing still accepts Arabic-Indic and Eastern Arabic-Indic digits (toLatinDigits).

const AR = '٠١٢٣٤٥٦٧٨٩';
const FA = '۰۱۲۳۴۵۶۷۸۹';

/** Latin digits from any digit set (Arabic-Indic or Eastern Arabic-Indic): for parsing what people type. */
export function toLatinDigits(value: string): string {
  return value.replace(/[٠-٩]/g, (d) => String(AR.indexOf(d))).replace(/[۰-۹]/g, (d) => String(FA.indexOf(d)));
}

/**
 * Formats a date as day-month-year with the given separator, in Latin digits in both languages
 * (Intl 'ar-u-nu-latn' in Arabic; Mustafa #23, 13 Dec — replaces F148's Arabic-Indic display).
 */
export function formatDate(date: Date, isRtl: boolean, separator = '-'): string {
  const parts = new Intl.DateTimeFormat(isRtl ? 'ar-u-nu-latn' : 'en-GB', { day: '2-digit', month: '2-digit', year: 'numeric' }).formatToParts(date);
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? '';
  return [get('day'), get('month'), get('year')].join(separator);
}

/** Parses "dd / mm / yyyy", "dd-mm-yyyy" or "dd/mm/yyyy" (spaces optional) typed in either digit set. Returns null if it is not a real date. */
export function parseDate(text: string): Date | null {
  const m = toLatinDigits(text).trim().match(/^(\d{1,2})\s*[-/.]\s*(\d{1,2})\s*[-/.]\s*(\d{4})$/);
  if (!m) return null;
  const [d, mo, y] = [Number(m[1]), Number(m[2]), Number(m[3])];
  const date = new Date(y, mo - 1, d);
  return date.getFullYear() === y && date.getMonth() === mo - 1 && date.getDate() === d ? date : null;
}
