import { TimelineItem } from './TimelineItem';

/** Figma sample. In Arabic "·" becomes "،"; the time is Latin 24-hour in both languages, as the set's Figma docs say (the RTL variant shows ١٠:٤٢, F139). */
export function TimelineItemSample({ t }: { t: (en: string, ar: string) => string }) {
  return (
    <ul style={{ margin: 0, padding: 0 }}>
      <TimelineItem hasLineBefore={false} time="10:42" title={t('Project cost forecast updated', 'تحديث توقعات تكلفة المشروع')} description={t('Project 6 · Forecast Cost changed from AED 17.9M to AED 18.6M.', 'المشروع ٦، تغيّرت التكلفة المتوقعة من 17.9 إلى 18.6 مليون درهم.')} actor={t('Maya Khaled', 'مايا خالد')} />
    </ul>
  );
}
