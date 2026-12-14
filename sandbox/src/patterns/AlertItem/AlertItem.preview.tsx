import { AlertItem } from './AlertItem';
import type { AlertItemVariantProps } from './AlertItem.variants';

/** Figma sample, word for word ("two digital milestone" is Figma test data, flagged F140). Codes Latin, numbers Latin (Mustafa #23). */
export function AlertItemSample({ tone, t }: { tone: AlertItemVariantProps['tone']; live?: boolean; t: (en: string, ar: string) => string }) {
  const labels = { error: t('Critical', 'حرج'), warning: t('Warning', 'تحذير'), info: t('Info', 'معلومة') };
  return <AlertItem tone={tone} toneLabel={labels[tone]} title={t('Project P12 is 47 days behind baseline', 'المشروع P12 متأخر 47 يومًا عن خط الأساس')} description={t('Impacts Goal G04 and two digital milestone', 'يؤثر على الهدف G04 ومعلمين رقميين')} />;
}
