import { useState } from 'react';
import { StructureTree } from './StructureTree';
import type { StructureTreeVariantProps } from './StructureTree.variants';

/** Figma sample (Arabic our own except the title; numbers Latin (Mustafa #23)). */
export function StructureTreeSample({ content, t }: { content: StructureTreeVariantProps['content']; live?: boolean; t: (en: string, ar: string) => string }) {
  const [sel, setSel] = useState('planning');
  const d = t('Evaluates the effectiveness of top-level management', 'يقيّم فعالية الإدارة العليا');
  const nodes = content === 'empty' ? [] : [
    { id: 'gov', title: t('Strategy & Governance', 'الاستراتيجية والحوكمة'), description: d, children: [{ id: 'planning', title: t('Planning', 'التخطيط'), children: [{ id: 'pp', title: t('Project Planning', 'تخطيط المشاريع') }] }] },
    { id: 'fin', title: t('Financial Health', 'الصحة المالية'), description: d, children: [{ id: 'budget', title: t('Budgeting', 'إعداد الميزانية') }] },
  ];
  return (
    <StructureTree title={t('Pillars List', 'قائمة الركائز')} treeLabel={t('Pillars', 'الركائز')} count={t('4 Items', '4 عناصر')} nodes={nodes} selectedId={sel} onSelect={setSel} defaultExpanded={['gov', 'planning']}
      empty={{ title: t('No pillars added yet', 'لم تُضف أي ركائز بعد'), description: t('Start by adding pillars from the library or create a new one.', 'ابدأ بإضافة ركائز من المكتبة أو أنشئ ركيزة جديدة.') }}
      addLabel={t('Add New Dimension', 'إضافة بُعد جديد')} />
  );
}
