import { PillarWheel } from './PillarWheel';

/** Figma sample (pillar names from the BarChart sample; Arabic copy from Figma where it exists). */
export function PillarWheelSample({ t, count = 8 }: { t: (en: string, ar: string) => string; count?: number }) {
  const rows: [string, string, number][] = [['Trusted Infrastructure and Investment', 'البنية التحتية والاستثمار الموثوق', 86], ['Customer and Workforce Value', 'قيمة المتعاملين والقوى العاملة', 81], ['Workforce and Service Continuity', 'استمرارية القوى العاملة والخدمات', 77], ['Inclusive Service Delivery', 'تقديم خدمات شاملة', 72], ['Community Access and Partnerships', 'وصول المجتمع والشراكات', 70], ['Access and Partnership Expansion', 'توسيع الوصول والشراكات', 58], ['Resilience and Stewardship', 'المرونة وحسن الإدارة', 52], ['Service Modernization', 'تحديث الخدمات', 47]];
  return <PillarWheel value="72%" label={t('Pillar health', 'صحة الركائز')} pillars={rows.slice(0, count).map(([en, ar, v]) => ({ label: t(en, ar), value: `${v}%`, tone: v >= 70 ? 'success' : v >= 50 ? 'warning' : 'error' }))} />;
}
