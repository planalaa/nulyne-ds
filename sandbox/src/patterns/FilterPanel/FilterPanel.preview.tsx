import { useState } from 'react';
import { Tag } from '../../components/Tag';
import { RefineGroup, WhatGroup, WhenGroup } from '../FilterGroup/FilterGroup.preview';
import { FilterPanel } from './FilterPanel';
import type { FilterPanelVariantProps } from './FilterPanel.variants';

/** Figma sample (codes Latin; Arabic our own except "المعروض"). */
export function FilterPanelSample({ isExpanded, live = false, t }: { isExpanded: FilterPanelVariantProps['isExpanded']; live?: boolean; t: (en: string, ar: string) => string }) {
  const [open, setOpen] = useState(isExpanded);
  const [q, setQ] = useState('');
  return (
    <FilterPanel
      label={t('Filter analyses', 'تصفية التحليلات')}
      search={{ label: t('Search summaries, gaps and recommendations', 'ابحث في الملخصات والفجوات والتوصيات'), placeholder: t('Search summaries, gaps and recommendations', 'ابحث في الملخصات والفجوات والتوصيات'), value: q, onChange: setQ }}
      isExpanded={live ? open : isExpanded}
      onExpandedChange={setOpen}
      toggleLabels={{ show: t('Show filters', 'إظهار عوامل التصفية'), hide: t('Hide filters', 'إخفاء عوامل التصفية') }}
      groups={<><WhatGroup t={t} /><WhenGroup t={t} /><RefineGroup t={t} /></>}
      showingLabel={t('Showing', 'المعروض')}
      chips={<><Tag isRemovable>{t('Goal: G-02', 'الهدف: \u200FG-02')}</Tag><Tag isRemovable>{t('+ related projects', '+ المشاريع المرتبطة')}</Tag><Tag isRemovable>{t('Q1 2026 → Q3 2026', 'الربع الأول 2026 ← الربع الثالث 2026')}</Tag></>}
      clearLabel={t('Clear all', 'مسح الكل')}
    />
  );
}
