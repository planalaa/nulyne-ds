import { Badge } from '../../components/Badge';
import { StrategySummary } from './StrategySummary';

/** Figma sample (Arabic our own). Scores Latin; the pillar count Latin like stat values. */
export function StrategySummarySample({ t }: { t: (en: string, ar: string) => string }) {
  const chips: [string, string][] = [['Digital Services', 'الخدمات الرقمية'], ['Data & AI', 'البيانات والذكاء الاصطناعي'], ['People', 'الأفراد'], ['Partnerships', 'الشراكات'], ['Governance', 'الحوكمة']];
  return (
    <StrategySummary
      title={t('Strategic Transformation Campus 2026–2030', 'حرم التحول الاستراتيجي 2026–2030')}
      visionLabel={t('Vision', 'الرؤية')}
      vision={t('“Deliver fast, seamless, fully digital public services.”', '«تقديم خدمات حكومية سريعة وسلسة ورقمية بالكامل.»')}
      current={{ label: t('Current Level · Transformer', 'المستوى الحالي، متحوّل'), value: '2.2 / 5' }}
      future={{ label: t('Future Level · Builder', 'المستوى المستقبلي، بانٍ'), value: '3.9 / 5' }}
      pillars={{ label: t('Strategic Pillars', 'الركائز الاستراتيجية'), count: '5', chips: <>{chips.map(([en, ar]) => <Badge key={en} tone="accent">{t(en, ar)}</Badge>)}</> }}
    />
  );
}
