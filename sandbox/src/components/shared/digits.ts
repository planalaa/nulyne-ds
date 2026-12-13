// Digits rule (rules.md): counts, dates, times, ordinals → Arabic-Indic in Arabic; scores, percentages, money, codes → Latin.

const AR = '٠١٢٣٤٥٦٧٨٩';
const FA = '۰۱۲۳۴۵۶۷۸۹';

/** Arabic-Indic digits for counts and ordinals ("3" → "٣"). */
export function toArabicDigits(value: string | number): string {
  return String(value).replace(/\d/g, (d) => AR[Number(d)]);
}

/** Latin digits from any digit set (Arabic-Indic or Eastern Arabic-Indic): for parsing what people type. */
export function toLatinDigits(value: string): string {
  return value.replace(/[٠-٩]/g, (d) => String(AR.indexOf(d))).replace(/[۰-۹]/g, (d) => String(FA.indexOf(d)));
}

/** A count or ordinal in the page's digits. */
export function localDigits(value: string | number, isRtl: boolean): string {
  return isRtl ? toArabicDigits(value) : String(value);
}

/**
 * Formats a date as day-month-year with the given separator. Arabic uses Intl 'ar-u-nu-arab'
 * (Arabic-Indic digits, F148 decided 13 Dec); English keeps Latin digits.
 */
export function formatDate(date: Date, isRtl: boolean, separator = '-'): string {
  const parts = new Intl.DateTimeFormat(isRtl ? 'ar-u-nu-arab' : 'en-GB', { day: '2-digit', month: '2-digit', year: 'numeric' }).formatToParts(date);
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
