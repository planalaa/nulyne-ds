import { useState } from 'react';
import { Badge } from '../../components/Badge';
import { ProgressTreeItem, type ProgressTreeItemProps } from './ProgressTreeItem';

/** A row that keeps its own open state (preview only). */
function Live(p: ProgressTreeItemProps) {
  const [open, setOpen] = useState(p.isExpanded ?? false);
  return <ProgressTreeItem {...p} isExpanded={open} onExpandedChange={setOpen} />;
}
import type { ProgressTreeItemVariantProps } from './ProgressTreeItem.variants';

/** Figma sample (money Latin, numbers Latin (Mustafa #23), codes Latin). */
export function ProgressTreeItemSample({ p, t, live = false }: { p: ProgressTreeItemVariantProps; t: (en: string, ar: string) => string; live?: boolean }) {
  const [open, setOpen] = useState(p.isExpanded);
  const isExpanded = live ? open : p.isExpanded;
  const title = t('Goal 1 — Reduce licensing time by 40%', 'الهدف 1 — خفض زمن الترخيص بنسبة 40%');
  const project = <ProgressTreeItem level="project" title={t('Online licence renewal', 'تجديد الترخيص إلكترونياً')} meta={t('Budget AED 2.1M', 'الميزانية 2.1 مليون درهم')} status={<Badge tone="success">{t('On track', 'على المسار')}</Badge>} progress={62} />;
  const child = p.level === 'goal'
    ? <Live level="initiative" title={t('Digital Licensing Platform', 'منصة الترخيص الرقمي')} meta={t('Budget AED 2.1M', 'الميزانية 2.1 مليون درهم')} progress={66}>{project}</Live>
    : project;
  if (p.level === 'project') return <ul style={{ margin: 0, padding: 0 }}><ProgressTreeItem level="project" title={title} meta={t('Budget AED 2.1M', 'الميزانية 2.1 مليون درهم')} status={<Badge tone="success">{t('On track', 'على المسار')}</Badge>} progress={62} /></ul>;
  return (
    <ul style={{ margin: 0, padding: 0 }}>
      <ProgressTreeItem level={p.level} title={title} codes={p.level === 'goal' ? <Badge>P1 · P2</Badge> : undefined} meta={p.level === 'initiative' ? t('Budget AED 2.1M', 'الميزانية 2.1 مليون درهم') : undefined} description={p.level === 'goal' ? t('2 initiatives', 'مبادرتان') : undefined} progress={62} isExpanded={isExpanded} onExpandedChange={setOpen}>
        {child}
      </ProgressTreeItem>
    </ul>
  );
}
