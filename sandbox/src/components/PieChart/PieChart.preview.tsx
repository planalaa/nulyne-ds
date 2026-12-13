import { PieChart } from './PieChart';
import type { PieChartVariantProps } from './PieChart.variants';

/** Samples: series = 5 levels; status = KPI status split. Arabic names are our own. */
export function PieChartSample({ p, t }: { p: PieChartVariantProps; t: (en: string, ar: string) => string }) {
  if (p.palette === 'series') {
    const rows: [string, string, number][] = [['Level 1', 'المستوى 1', 30], ['Level 2', 'المستوى 2', 25], ['Level 3', 'المستوى 3', 20], ['Level 4', 'المستوى 4', 15], ['Level 5', 'المستوى 5', 10]];
    return <PieChart type={p.type} palette="series" label={t('Goal performance distribution', 'توزيع أداء الأهداف')} valueLabel={t('Share', 'النسبة')} data={rows.map(([en, ar, value]) => ({ label: t(en, ar), value }))} />;
  }
  return <PieChart type={p.type} palette="status" label={t('KPI status', 'حالة المؤشرات')} valueLabel={t('Share', 'النسبة')} data={[{ label: t('On track', 'على المسار'), value: 45, tone: 'success' }, { label: t('At risk', 'معرّض للخطر'), value: 25, tone: 'warning' }, { label: t('Off track', 'خارج المسار'), value: 15, tone: 'error' }, { label: t('Completed', 'مكتمل'), value: 10, tone: 'progress' }, { label: t('Not started', 'لم يبدأ'), value: 5, tone: 'track' }]} />;
}
