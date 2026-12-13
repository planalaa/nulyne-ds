import { BarChart } from './BarChart';
import type { BarChartVariantProps } from './BarChart.variants';

/** Figma samples (Arabic category names are Figma's; status values per the 70 / 50 thresholds). */
export function BarChartSample({ p, t }: { p: BarChartVariantProps; t: (en: string, ar: string) => string }) {
  if (p.palette === 'series') {
    const cats: [string, string, number, number][] = [['Operating Model', 'نموذج التشغيل', 2, 3], ['Process Excellence', 'التميز في العمليات', 2, 3], ['Governance & Risk', 'الحوكمة والمخاطر', 2, 3], ['Human Resources', 'الموارد البشرية', 2, 3], ['Digital Enablement', 'التمكين الرقمي', 2, 3], ['Performance Mgmt', 'إدارة الأداء', 2, 3]];
    return <BarChart palette="series" categoryLabel={t('Pillar', 'الركيزة')} label={t('Current vs Target Level', 'المستوى الحالي مقابل المستهدف')} series={[t('Current Level', 'المستوى الحالي'), t('Target Level', 'المستوى المستهدف')]} data={cats.map(([en, ar, a, b]) => ({ label: t(en, ar), values: [a, b] }))} />;
  }
  const cats: [string, string, number][] = [['Trusted Infrastructure and Investment', 'البنية التحتية والاستثمار الموثوق', 86], ['Customer and Workforce Value', 'قيمة المتعاملين والقوى العاملة', 81], ['Workforce and Service Continuity', 'استمرارية القوى العاملة والخدمات', 77], ['Inclusive Service Delivery', 'تقديم خدمات شاملة', 72], ['Community Access and Partnerships', 'وصول المجتمع والشراكات', 70], ['Access and Partnership Expansion', 'توسيع الوصول والشراكات', 58], ['Resilience and Stewardship', 'المرونة وحسن الإدارة', 52], ['Service Modernization', 'تحديث الخدمات', 47]];
  return <BarChart palette="status" categoryLabel={t('Pillar', 'الركيزة')} valueLabel={t('Health', 'الصحة')} label={t('Strategy health by pillar', 'صحة الاستراتيجية حسب الركيزة')} threshold={{ value: 70, label: t('On-track threshold · 70%', 'عتبة المسار، 70%') }} data={cats.map(([en, ar, v]) => ({ label: t(en, ar), values: [v], tone: v >= 70 ? 'success' : v >= 50 ? 'warning' : 'error', isMuted: v < 70 }))} />;
}
