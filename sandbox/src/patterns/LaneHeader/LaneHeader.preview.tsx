import { LaneHeader } from './LaneHeader';

/** Figma sample (Arabic from Figma; numbers Latin (Mustafa #23)). */
export function LaneHeaderSample({ t }: { t: (en: string, ar: string) => string }) {
  return <LaneHeader title={t('Strategic goals', 'الأهداف الاستراتيجية')} meta={t('8 of 32 goals', '8 من 32 هدفًا')} href="#goals" linkLabel={t('Open strategic goals', 'فتح الأهداف الاستراتيجية')} />;
}
