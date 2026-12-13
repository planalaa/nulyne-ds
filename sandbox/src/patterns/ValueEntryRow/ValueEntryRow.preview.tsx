import { useState } from 'react';
import { ValueEntryRow } from './ValueEntryRow';
import type { ValueEntryRowVariantProps } from './ValueEntryRow.variants';

/** Figma sample (Arabic from Figma; money Latin). Figma's edit input shows 478,000 and read-only 450,000 (test data, F150); code uses the value prop. */
export function ValueEntryRowSample({ mode, t }: { mode: ValueEntryRowVariantProps['mode']; t: (en: string, ar: string) => string }) {
  const [v, setV] = useState('450,000');
  return <ValueEntryRow mode={mode} label={t('Forecast Cost', 'تكلفة التوقع')} hint={t('· estimate at completion', '، التقدير عند الإنجاز')} value={v} onValueChange={setV} currency={t('AED', 'درهم')} previous={t('Previous: AED 455,000', 'السابق: 455,000 درهم')} />;
}
