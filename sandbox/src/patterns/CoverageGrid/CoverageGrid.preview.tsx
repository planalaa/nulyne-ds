import { Select } from '../../components/Select';
import type { PeriodChipProps } from '../../components/PeriodChip';
import { CoverageGrid } from './CoverageGrid';

type T = (en: string, ar: string) => string;
const months: [string, string, string, string][] = [['Jan', 'يناير', '31 Jan', '٣١ يناير'], ['Feb', 'فبراير', '28 Feb', '٢٨ فبراير'], ['Q1', 'ر١', '31 Mar', '٣١ مارس'], ['Apr', 'أبريل', '30 Apr', '٣٠ أبريل'], ['May', 'مايو', '31 May', '٣١ مايو'], ['Q2', 'ر٢', '30 Jun', '٣٠ يونيو'], ['Jul', 'يوليو', '31 Jul', '٣١ يوليو'], ['Aug', 'أغسطس', '31 Aug', '٣١ أغسطس'], ['Q3', 'ر٣', '30 Sep', '٣٠ سبتمبر'], ['Oct', 'أكتوبر', '31 Oct', '٣١ أكتوبر'], ['Nov', 'نوفمبر', '30 Nov', '٣٠ نوفمبر'], ['Year', 'السنة', '31 Dec', '٣١ ديسمبر']];
const y2026: NonNullable<PeriodChipProps['status']>[] = ['published', 'notRequired', 'published', 'published', 'notRequired', 'published', 'published', 'due', 'missing', 'notEnded', 'notEnded', 'notEnded'];

/** Figma sample (2025 outside the strategy, 2026 mixed). Labels from Figma; month and status Arabic our own; dates and counts Arabic-Indic. */
export function CoverageGridSample({ t }: { t: T }) {
  const chips = (year: string) => months.map(([en, ar, d, da], i): PeriodChipProps => ({ label: t(en, ar), date: year === '2025' ? t(d, da) : y2026[i] === 'missing' ? t('Missing', 'مفقودة') : y2026[i] === 'notRequired' ? '—' : t(d, da), status: year === '2025' ? 'outside' : y2026[i], hasDraft: year === '2026' && i === 7 }));
  return (
    <CoverageGrid
      label={t('Edition coverage', 'تغطية الإصدارات')}
      scope={<Select hasLabel={false} aria-label={t('Scope', 'النطاق')} value="all" options={[{ value: 'all', label: t('Whole strategy', 'الاستراتيجية كاملة') }]} />}
      range={t('Editions, 2025–2027', 'الإصدارات، ٢٠٢٥–٢٠٢٧')}
      counts={[{ value: t('10', '١٠'), label: t('published', 'منشورة') }, { value: t('1', '١'), label: t('due', 'مستحق'), tone: 'warning' }, { value: t('3', '٣'), label: t('missing', 'مفقودة'), tone: 'error' }]}
      hideLabel={t('Hide', 'إخفاء')}
      rows={[{ year: t('2025', '٢٠٢٥'), chips: chips('2025') }, { year: t('2026', '٢٠٢٦'), chips: chips('2026') }]}
      legend={[{ status: 'published', label: t('Published', 'منشورة') }, { status: 'due', label: t('Due', 'مستحقة') }, { status: 'missing', label: t('Missing', 'مفقودة') }, { status: 'notRequired', label: t('Not required', 'غير مطلوبة') }, { status: 'notEnded', label: t('Not ended', 'لم تنتهِ') }, { status: 'outside', label: t('Outside the strategy', 'خارج الاستراتيجية') }, { status: 'draft', label: t('Draft', 'مسودة') }]}
    />
  );
}
