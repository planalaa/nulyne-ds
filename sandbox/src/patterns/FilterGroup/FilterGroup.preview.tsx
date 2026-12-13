import { CalendarRange, SlidersHorizontal, Target } from 'lucide-react';
import { useState } from 'react';
import { ButtonGroup } from '../../components/ButtonGroup';
import { ButtonGroupItem } from '../../components/ButtonGroupItem';
import { Select } from '../../components/Select';
import { Toggle } from '../../components/Toggle';
import { FilterGroup } from './FilterGroup';

type T = (en: string, ar: string) => string;
const opt = (t: T, en: string, ar: string) => ({ value: en, label: t(en, ar) });

function Segmented({ t, label, items, initial }: { t: T; label: string; items: [string, string][]; initial: string }) {
  const [v, setV] = useState(initial);
  return <ButtonGroup size="sm" value={v} onChange={setV} aria-label={label}>{items.map(([en, ar]) => <ButtonGroupItem key={en} value={en}>{t(en, ar)}</ButtonGroupItem>)}</ButtonGroup>;
}

/** The three FilterPanel groups (Figma text word for word; Arabic our own except the What group). */
export function WhatGroup({ t }: { t: T }) {
  const [on, setOn] = useState(true);
  return (
    <FilterGroup icon={Target} title={t('What', 'ماذا')} summary={t('Goal G-02 + 5 related projects', 'الهدف \u200FG-02 و٥ مشاريع مرتبطة')}>
      <Segmented t={t} label={t('Level', 'المستوى')} items={[['Strategy', 'الاستراتيجية'], ['Goals', 'الأهداف'], ['Projects', 'المشاريع']]} initial="Goals" />
      <Select size="sm" hasLabel={false} aria-label={t('Goal', 'الهدف')} value="G-02" options={[opt(t, 'G-02', 'G-02'), opt(t, 'G-04', 'G-04')]} />
      <Toggle label={t('Include related projects', 'تضمين المشاريع المرتبطة')} checked={on} onChange={(e) => setOn(e.currentTarget.checked)} />
      <p className="nl-filter-group__note">{t("Each goal's projects on the cut-off date.", 'مشاريع كل هدف في تاريخ القطع.')}</p>
    </FilterGroup>
  );
}
export function WhenGroup({ t }: { t: T }) {
  return (
    <FilterGroup icon={CalendarRange} title={t('When', 'متى')} summary={t('3 quarterly editions · all published', '٣ إصدارات ربع سنوية، كلها منشورة')}>
      <Segmented t={t} label={t('Editions', 'الإصدارات')} items={[['Latest', 'الأحدث'], ['One', 'واحد'], ['Range', 'نطاق'], ['All', 'الكل']]} initial="Range" />
      <span className="nl-filter-group__label">{t('Edition type', 'نوع الإصدار')}</span>
      <Segmented t={t} label={t('Edition type', 'نوع الإصدار')} items={[['Monthly', 'شهري'], ['Quarterly', 'ربع سنوي'], ['Year', 'سنوي'], ['All types', 'كل الأنواع']]} initial="Quarterly" />
      <div className="nl-filter-group__pair">
        <Select size="sm" label={t('From', 'من')} value="Q1 2026" options={[opt(t, 'Q1 2026', 'الربع الأول ٢٠٢٦')]} />
        <Select size="sm" label={t('To', 'إلى')} value="Q3 2026" options={[opt(t, 'Q3 2026', 'الربع الثالث ٢٠٢٦')]} />
      </div>
    </FilterGroup>
  );
}
export function RefineGroup({ t }: { t: T }) {
  return (
    <FilterGroup icon={SlidersHorizontal} title={t('Refine', 'تحسين')} summary={t('All content · all sources · any status', 'كل المحتوى، كل المصادر، أي حالة')}>
      <div className="nl-filter-group__pair">
        <Select size="sm" label={t('Content', 'المحتوى')} value="all" options={[{ value: 'all', label: t('All content', 'كل المحتوى') }]} />
        <Select size="sm" label={t('Source', 'المصدر')} value="all" options={[{ value: 'all', label: t('All sources', 'كل المصادر') }]} />
      </div>
      <div className="nl-filter-group__pair">
        <Select size="sm" label={t('Goal status on cut-off', 'حالة الهدف في تاريخ القطع')} value="any" options={[{ value: 'any', label: t('Any status', 'أي حالة') }]} />
        <Select size="sm" label={t('Goal status now', 'حالة الهدف الآن')} value="any" options={[{ value: 'any', label: t('Any status', 'أي حالة') }]} />
      </div>
    </FilterGroup>
  );
}
export function FilterGroupSample({ t }: { t: T }) { return <WhatGroup t={t} />; }
