import { Badge } from '../../components/Badge';
import { DayGroup } from './DayGroup';

/** Figma sample (all numbers Latin (Mustafa #23)). */
export function DayGroupSample({ t }: { t: (en: string, ar: string) => string }) {
  return <DayGroup day={t('Today', 'اليوم')} date={t('28 Aug 2026', '28 أغسطس 2026')} count={<Badge tone="info">{t('8 events', '8 أحداث')}</Badge>} />;
}
