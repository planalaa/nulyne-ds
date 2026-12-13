import { TimelineItem } from './TimelineItem';

/** Figma sample. In Arabic "·" becomes "،"; the time is Arabic-Indic in RTL, like dates (rules.md; Figma's RTL variant agrees). */
export function TimelineItemSample({ t }: { t: (en: string, ar: string) => string }) {
  return (
    <ul style={{ margin: 0, padding: 0 }}>
      <TimelineItem hasLineBefore={false} time={t('10:42', '١٠:٤٢')} title={t('Project cost forecast updated', 'تحديث توقعات تكلفة المشروع')} description={t('Project 6 · Forecast Cost changed from AED 17.9M to AED 18.6M.', 'المشروع ٦، تغيّرت التكلفة المتوقعة من 17.9 إلى 18.6 مليون درهم.')} actor={t('Maya Khaled', 'مايا خالد')} />
    </ul>
  );
}
