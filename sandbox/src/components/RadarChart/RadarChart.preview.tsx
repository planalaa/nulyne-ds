import { RadarChart } from './RadarChart';

/** Figma samples: 5 axes (result overview) and 8 pillars with toned values (performance). */
export function RadarChartSample({ axes, t }: { axes: 5 | 8; t: (en: string, ar: string) => string }) {
  if (axes === 5) {
    const rows: [string, string, number][] = [['Strategy', 'الاستراتيجية', 80], ['Governance', 'الحوكمة', 70], ['Customer', 'العملاء', 65], ['Technology', 'التقنية', 60], ['People', 'الموظفون', 75]];
    return <RadarChart label={t('Score visualization', 'عرض الدرجات')} valueLabel={t('Score', 'الدرجة')} data={rows.map(([en, ar, value]) => ({ label: t(en, ar), value }))} />;
  }
  const rows: [string, string, number][] = [['Trusted Infrastructure and Investment', 'البنية التحتية والاستثمار الموثوق', 86], ['Customer and Workforce Value', 'قيمة المتعاملين والقوى العاملة', 81], ['Workforce and Service Continuity', 'استمرارية القوى العاملة والخدمات', 77], ['Inclusive Service Delivery', 'تقديم خدمات شاملة', 72], ['Community Access and Partnerships', 'وصول المجتمع والشراكات', 70], ['Access and Partnership Expansion', 'توسيع الوصول والشراكات', 58], ['Resilience and Stewardship', 'المرونة وحسن الإدارة', 52], ['Service Modernization', 'تحديث الخدمات', 47]];
  return <RadarChart label={t('Performance by pillar', 'الأداء حسب الركيزة')} valueLabel={t('Performance', 'الأداء')} data={rows.map(([en, ar, value]) => ({ label: t(en, ar), value, tone: value >= 70 ? 'success' : value >= 50 ? 'warning' : 'error' }))} />;
}
