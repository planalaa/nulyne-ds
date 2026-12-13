import { Badge } from '../Badge';
import { ComparisonBarRow } from './ComparisonBarRow';
import type { ComparisonBarRowVariantProps } from './ComparisonBarRow.variants';

/** Figma-like rows (KPI names and Arabic are our own). Variance is a number in the KPI's unit (Latin). */
export function ComparisonBarRowSample({ tone, t }: { tone: ComparisonBarRowVariantProps['varianceTone']; t: (en: string, ar: string) => string }) {
  const row = {
    error: { title: t('Customer satisfaction', 'رضا المتعاملين'), actual: 78, variance: '−22', badge: <Badge tone="error">{t('Below target', 'دون المستهدف')}</Badge> },
    success: { title: t('Service availability', 'توفر الخدمات'), actual: 100, variance: '+4', badge: <Badge tone="success">{t('Above target', 'فوق المستهدف')}</Badge> },
    neutral: { title: t('Digital adoption', 'التبني الرقمي'), actual: 96, variance: '0', badge: <Badge>{t('On target', 'ضمن المستهدف')}</Badge> },
  }[tone];
  return <ComparisonBarRow title={row.title} caption={t(`Target 96 · Actual ${row.actual}`, `المستهدف 96، الفعلي ${row.actual}`)} target={96} actual={row.actual} variance={row.variance} varianceTone={tone} status={row.badge} />;
}
