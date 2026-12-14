import { Select } from '../../components/Select';
import type { PeriodChipProps } from '../../components/PeriodChip';
import { CoverageGrid } from './CoverageGrid';

type T = (en: string, ar: string) => string;
const months: [string, string, string, string][] = [['Jan', 'يناير', '31 Jan', '31 يناير'], ['Feb', 'فبراير', '28 Feb', '28 فبراير'], ['Q1', 'ر1', '31 Mar', '31 مارس'], ['Apr', 'أبريل', '30 Apr', '30 أبريل'], ['May', 'مايو', '31 May', '31 مايو'], ['Q2', 'ر2', '30 Jun', '30 يونيو'], ['Jul', 'يوليو', '31 Jul', '31 يوليو'], ['Aug', 'أغسطس', '31 Aug', '31 أغسطس'], ['Q3', 'ر3', '30 Sep', '30 سبتمبر'], ['Oct', 'أكتوبر', '31 Oct', '31 أكتوبر'], ['Nov', 'نوفمبر', '30 Nov', '30 نوفمبر'], ['Year', 'السنة', '31 Dec', '31 ديسمبر']];
const y2026: NonNullable<PeriodChipProps['status']>[] = ['published', 'notRequired', 'published', 'published', 'notRequired', 'published', 'published', 'due', 'missing', 'notEnded', 'notEnded', 'notEnded'];

/** Figma sample (2025 outside the strategy, 2026 mixed). Labels from Figma; month and status Arabic our own; all numbers Latin (Mustafa #23). */
export function CoverageGridSample({ t }: { t: T }) {
  const chips = (year: string) => months.map(([en, ar, d, da], i): PeriodChipProps => ({ label: t(en, ar), date: year === '2025' ? t(d, da) : y2026[i] === 'missing' ? t('Missing', 'مفقودة') : y2026[i] === 'notRequired' ? '—' : t(d, da), status: year === '2025' ? 'outside' : y2026[i], hasDraft: year === '2026' && i === 7 }));
  return (
    <CoverageGrid
      label={t('Edition coverage', 'تغطية الإصدارات')}
      scope={<Select hasLabel={false} aria-label={t('Scope', 'النطاق')} value="all" options={[{ value: 'all', label: t('Whole strategy', 'الاستراتيجية كاملة') }]} />}
      range={t('Editions, 2025–2027', 'الإصدارات، 2025–2027')}
      counts={[{ value: t('10', '10'), label: t('published', 'منشورة') }, { value: t('1', '1'), label: t('due', 'مستحق'), tone: 'warning' }, { value: t('3', '3'), label: t('missing', 'مفقودة'), tone: 'error' }]}
      hideLabel={t('Hide', 'إخفاء')}
      rows={[{ year: t('2025', '2025'), chips: chips('2025') }, { year: t('2026', '2026'), chips: chips('2026') }]}
      legend={[{ status: 'published', label: t('Published', 'منشورة') }, { status: 'due', label: t('Due', 'مستحقة') }, { status: 'missing', label: t('Missing', 'مفقودة') }, { status: 'notRequired', label: t('Not required', 'غير مطلوبة') }, { status: 'notEnded', label: t('Not ended', 'لم تنتهِ') }, { status: 'outside', label: t('Outside the strategy', 'خارج الاستراتيجية') }, { status: 'draft', label: t('Draft', 'مسودة') }]}
    />
  );
}
