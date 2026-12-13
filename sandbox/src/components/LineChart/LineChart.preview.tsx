import { LineChart } from './LineChart';

/** Figma samples: 5 points on 0–5 (result overview), 7 on 1–5 (dashboard). Arabic names are our own. */
export function LineChartSample({ points, t, hasValueLabels = false }: { points: 5 | 7; t: (en: string, ar: string) => string; hasValueLabels?: boolean }) {
  const five: [string, string, number][] = [['Governance', 'الحوكمة', 2.0], ['HR & Culture', 'الموارد البشرية والثقافة', 3.5], ['Digital Transformation', 'التحول الرقمي', 4.0], ['Strategy Leadership', 'القيادة الاستراتيجية', 2.4], ['Financial Performance', 'الأداء المالي', 3.0]];
  const seven: [string, string, number][] = [['Jan', 'يناير', 2.1], ['Feb', 'فبراير', 2.6], ['Mar', 'مارس', 3.0], ['Apr', 'أبريل', 2.8], ['May', 'مايو', 3.4], ['Jun', 'يونيو', 3.9], ['Jul', 'يوليو', 4.2]];
  const rows = points === 5 ? five : seven;
  return <LineChart label={t('Assessment level distribution', 'توزيع مستويات التقييم')} valueLabel={t('Score', 'الدرجة')} min={points === 5 ? 0 : 1} max={5} hasValueLabels={hasValueLabels} data={rows.map(([en, ar, value]) => ({ label: t(en, ar), value }))} />;
}
