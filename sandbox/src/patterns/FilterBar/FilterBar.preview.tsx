import { Select } from '../../components/Select';
import { FilterBar } from './FilterBar';
import type { FilterBarVariantProps } from './FilterBar.variants';

/** Figma sample: search + Sort / Filter Selects. */
export function FilterBarSample({ p, t }: { p: FilterBarVariantProps; t: (en: string, ar: string) => string }) {
  const labelled = p.layout === 'labelled';
  return (
    <FilterBar layout={p.layout} label={t('Assessments', 'التقييمات')} search={{ label: t('Search', 'بحث'), placeholder: t('Search...', 'بحث...') }} onReset={labelled ? () => {} : undefined}>
      <Select size="lg" hasLabel={labelled} label={t('Sort By', 'ترتيب حسب')} aria-label={t('Sort By', 'ترتيب حسب')} placeholder={t('Sort by: Date Updated', 'ترتيب حسب: تاريخ التحديث')} options={[{ value: 'date', label: t('Date Updated', 'تاريخ التحديث') }, { value: 'name', label: t('Name', 'الاسم') }]} />
      <Select size="lg" hasLabel={labelled} label={t('Filter', 'تصفية')} aria-label={t('Filter', 'تصفية')} placeholder={t('Filter by: All Types', 'تصفية حسب: كل الأنواع')} options={[{ value: 'all', label: t('All Types', 'كل الأنواع') }]} />
    </FilterBar>
  );
}
