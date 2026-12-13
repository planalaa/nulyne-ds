import { LaneHeader } from './LaneHeader';

/** Figma sample (Arabic from Figma; counts Arabic-Indic). */
export function LaneHeaderSample({ t }: { t: (en: string, ar: string) => string }) {
  return <LaneHeader title={t('Strategic goals', 'الأهداف الاستراتيجية')} meta={t('8 of 32 goals', '٨ من ٣٢ هدفًا')} href="#goals" linkLabel={t('Open strategic goals', 'فتح الأهداف الاستراتيجية')} />;
}
