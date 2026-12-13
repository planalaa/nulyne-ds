import { RoadmapChart } from './RoadmapChart';
import type { RoadmapChartVariantProps } from './RoadmapChart.variants';

/** Figma sample (goal codes Latin with U+200F in Arabic, as codes). */
export function RoadmapChartSample({ scale, t }: { scale: RoadmapChartVariantProps['scale']; t: (en: string, ar: string) => string }) {
  const periods = scale === 'year' ? ['2026', '2027', '2028', '2029'] : ['2026', '2027', '2028', '2029', '2030', '2031'];
  const k = scale === 'year' ? 1 : 4 / 6;
  return (
    <RoadmapChart
      label={t('Transformation roadmap data', 'بيانات خارطة طريق التحول')}
      headers={{ item: t('Item', 'البند'), start: t('Start', 'البداية'), end: t('End', 'النهاية'), progress: t('Completion', 'نسبة الإنجاز') }}
      title={t('Transformation roadmap', 'خارطة طريق التحول')}
      description={t('Bar position = schedule · Shaded fill = overall completion · One row per goal or initiative', 'موضع الشريط = الجدول الزمني، التعبئة = نسبة الإنجاز، صف لكل هدف أو مبادرة')}
      periods={periods}
      groups={[
        { label: t('Strategic Goals', 'الأهداف الاستراتيجية'), rows: [
          [{ label: t('G1. 100% digital licensing by 2028', '\u200FG1. ترخيص رقمي بنسبة 100% بحلول 2028'), start: 0, end: 3 * k, progress: 58 }, { label: t('G7. Establish licensing analytics platform', '\u200FG7. إنشاء منصة تحليلات الترخيص'), start: 3 * k, end: 4 * k, progress: 12 }],
          [{ label: t('G2. Reduce manual transactions by 80%', '\u200FG2. خفض المعاملات اليدوية بنسبة 80%'), start: 0, end: 1.5 * k, progress: 64 }, { label: t('G8. Enable data-driven decision making', '\u200FG8. تمكين اتخاذ القرار المبني على البيانات'), start: 3 * k, end: 4 * k, progress: 8 }],
        ] },
        { label: t('Initiatives', 'المبادرات'), rows: [
          [{ label: t('Digital Licensing Platform', 'منصة الترخيص الرقمي'), start: 0, end: 3 * k, progress: 66 }],
          [{ label: t('AI-Based Eligibility & Risk Engine', 'محرك الأهلية والمخاطر بالذكاء الاصطناعي'), start: 1 * k, end: 3 * k, progress: 24 }],
        ] },
      ]}
    />
  );
}
