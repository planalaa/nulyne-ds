import { useState } from 'react';
import { GroupedListGroupSample } from '../GroupedListGroup/GroupedListGroup.preview';
import { GroupedList } from './GroupedList';

/** Figma sample: General Questions open, three groups closed. */
export function GroupedListSample({ t }: { t: (en: string, ar: string) => string }) {
  const groups: [string, string, number][] = [['General Questions', 'أسئلة عامة', 4], ['Defining Ambition', 'تحديد الطموح', 3], ['Designing the Path', 'تصميم المسار', 2], ['Aligning on Measurement', 'التوافق على القياس', 2]];
  const [open, setOpen] = useState(0);
  return (
    <GroupedList>
      {groups.map(([en, ar, n], i) => <GroupedListGroupSample key={i} t={t} title={t(en, ar)} n={n} isExpanded={open === i} onExpandedChange={(v) => setOpen(v ? i : -1)} />)}
    </GroupedList>
  );
}
