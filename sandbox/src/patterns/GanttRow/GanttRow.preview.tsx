import { GanttRow } from './GanttRow';
import type { GanttRowVariantProps } from './GanttRow.variants';

/** Figma sample "Mobile Service Adoption" (Apr 2024 – Sep 2026 on a 2023–2027 track; Arabic our own, dates Arabic-Indic). */
export function GanttRowSample({ p, t }: { p: GanttRowVariantProps; t: (en: string, ar: string) => string }) {
  return (
    <ul style={{ margin: 0, padding: 0 }}>
      <GanttRow {...p} title={t('Mobile Service Adoption', 'تبنّي خدمات الجوال')} caption={t(p.rowType === 'initiative' ? 'Initiative · Apr 2024 – Sep 2026' : 'Project · Apr 2024 – Sep 2026', p.rowType === 'initiative' ? 'مبادرة، أبريل ٢٠٢٤ – سبتمبر ٢٠٢٦' : 'مشروع، أبريل ٢٠٢٤ – سبتمبر ٢٠٢٦')} meta={t('2 projects', 'مشروعان')} progress={41} start={15 / 60} end={45 / 60} />
    </ul>
  );
}
