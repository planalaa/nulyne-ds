import { TimelineItem } from './TimelineItem';

/** Figma sample. In Arabic "·" becomes "،"; times are Latin, like every number (Mustafa #23). */
export function TimelineItemSample({ t }: { t: (en: string, ar: string) => string }) {
  return (
    <ul style={{ margin: 0, padding: 0 }}>
      <TimelineItem hasLineBefore={false} time={t('10:42', '10:42')} title={t('Project cost forecast updated', 'تحديث توقعات تكلفة المشروع')} description={t('Project 6 · Forecast Cost changed from AED 17.9M to AED 18.6M.', 'المشروع 6، تغيّرت التكلفة المتوقعة من 17.9 إلى 18.6 مليون درهم.')} actor={t('Yasmin Fouad', 'ياسمين فؤاد')} />
    </ul>
  );
}
