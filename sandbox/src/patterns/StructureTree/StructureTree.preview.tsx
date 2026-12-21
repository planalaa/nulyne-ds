import { useState } from 'react';
import { StructureTree } from './StructureTree';
import type { StructureTreeVariantProps } from './StructureTree.variants';

/** Figma sample (Arabic our own except the title; numbers Latin (Mustafa #23)). */
export function StructureTreeSample({ content, nodeIcons = false, t }: { content: StructureTreeVariantProps['content']; live?: boolean; nodeIcons?: boolean; t: (en: string, ar: string) => string }) {
  const [sel, setSel] = useState('planning');
  const d = t('Evaluates the effectiveness of top-level management', 'يقيّم فعالية الإدارة العليا');
  const ty = <T extends string>(type: T) => (nodeIcons ? { type } : {});
  const nodes = content === 'empty' ? [] : [
    { id: 'gov', title: t('Strategy & Governance', 'الاستراتيجية والحوكمة'), description: d, ...ty('dimension' as const), children: [{ id: 'planning', title: t('Planning', 'التخطيط'), ...ty('subDimension' as const), children: [{ id: 'pp', title: t('Project Planning', 'تخطيط المشاريع'), ...ty('question' as const) }] }] },
    { id: 'fin', title: t('Financial Health', 'الصحة المالية'), description: d, ...ty('dimension' as const), children: [{ id: 'budget', title: t('Budgeting', 'إعداد الميزانية'), ...ty('subDimension' as const) }] },
  ];
  return (
    <StructureTree title={t('Pillars List', 'قائمة الركائز')} treeLabel={t('Pillars', 'الركائز')} count={t('4 Items', '4 عناصر')} nodes={nodes} selectedId={sel} onSelect={setSel} defaultExpanded={['gov', 'planning']}
      empty={{ title: t('No pillars added yet', 'لم تُضف أي ركائز بعد'), description: t('Start by adding pillars from the library or create a new one.', 'ابدأ بإضافة ركائز من المكتبة أو أنشئ ركيزة جديدة.') }}
      addLabel={t('Add New Dimension', 'إضافة بُعد جديد')} />
  );
}
