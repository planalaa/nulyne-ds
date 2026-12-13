import { Badge } from '../../components/Badge';
import { DayGroup } from './DayGroup';

/** Figma sample (dates and counts Arabic-Indic). */
export function DayGroupSample({ t }: { t: (en: string, ar: string) => string }) {
  return <DayGroup day={t('Today', 'اليوم')} date={t('28 Aug 2026', '٢٨ أغسطس ٢٠٢٦')} count={<Badge tone="info">{t('8 events', '٨ أحداث')}</Badge>} />;
}
