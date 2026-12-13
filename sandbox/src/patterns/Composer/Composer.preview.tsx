import { useState } from 'react';
import { Composer } from './Composer';

/** Figma sample, word for word ("Update post . All RACI notified." is Figma test data, F150). Arabic from Figma. */
export function ComposerSample({ t }: { t: (en: string, ar: string) => string }) {
  const [v, setV] = useState('');
  return <Composer label={t('Regular KPI update', 'تحديث دوري للمؤشر')} placeholder={t('Post a regular update for this KPI…', 'انشر تحديثًا دوريًا لهذا المؤشر…')} value={v} onValueChange={setV} submitLabel={t('Post KPI update', 'نشر تحديث المؤشر')} onPost={() => setV('')} note={t('Update post . All RACI notified.', 'نشر التحديث، يتم إشعار جميع أعضاء RACI.')} />;
}
