import { useState, type ReactNode } from 'react';
import { Badge } from '../../components/Badge';
import { Button } from '../../components/Button';
import { EditionTimelineEntry } from './EditionTimelineEntry';
import type { EditionTimelineEntryVariantProps } from './EditionTimelineEntry.variants';

type T = (en: string, ar: string) => string;
/** Figma sample (Arabic from Figma; quarters "ر3" as the Arabic period label). */
export function EditionEntry({ type, t, content, hasRailTop, hasRailBottom, q = 3 }: { type: EditionTimelineEntryVariantProps['type']; t: T; content?: ReactNode; hasRailTop?: boolean; hasRailBottom?: boolean; q?: 2 | 3 | 4 }) {
  const [open, setOpen] = useState(q === 3);
  const d = { 2: ['30 Jun 2026', '30 يونيو 2026', 'Apr–Jun 2026 · published 9 Jul 2026 by Tarek Wael', 'أبريل–يونيو 2026، نُشر في 9 يوليو 2026 بواسطة طارق وائل', '1 goal · 4 related projects · 16 gaps · 13 recommendations', 'هدف واحد، 4 مشاريع مرتبطة، 16 فجوة، 13 توصية'], 3: ['30 Sep 2026', '30 سبتمبر 2026', 'Jul–Sep 2026 · published 6 Oct 2026 by Lina Fares', 'يوليو–سبتمبر 2026، نُشر في 6 أكتوبر 2026 بواسطة لينا فارس', '1 goal · 5 related projects · 19 gaps · 16 recommendations', 'هدف واحد، 5 مشاريع مرتبطة، 19 فجوة، 16 توصية'], 4: ['31 Dec 2026', '31 ديسمبر 2026', '', '', '', ''] }[q];
  const qAr = { 2: 'ر2', 3: 'ر3', 4: 'ر4' }[q];
  const qTitle = { 2: 'الربع الثاني 2026', 3: 'الربع الثالث 2026', 4: 'الربع الرابع 2026' }[q];
  if (type === 'notEnded') return <EditionTimelineEntry type="notEnded" hasRailTop={hasRailTop} hasRailBottom={hasRailBottom} periodLabel={t(`Q${q}`, qAr)} periodDate={t(d[0], d[1])} editionType={t('Quarterly', 'ربع سنوي')} title={t(`Q${q} 2026`, qTitle)} meta={t('Covered by the year edition', 'مشمول في الإصدار السنوي')} />;
  return (
    <EditionTimelineEntry
      hasRailTop={hasRailTop} hasRailBottom={hasRailBottom}
      periodLabel={t(`Q${q}`, qAr)} periodDate={t(d[0], d[1])} editionType={t('Quarterly', 'ربع سنوي')}
      title={t(`Q${q} 2026`, qTitle)} meta={t(d[2], d[3])}
      actions={<Button variant="link" size="sm">{t('Open edition', 'فتح الإصدار')}</Button>}
      toggle={<Button variant="neutral" size="sm" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? t('Collapse', 'طيّ') : t('Expand', 'توسيع')}</Button>}
      summary={t(d[4], d[5])}
      isExpanded={open}
    >
      {content ?? <div className="nl-edition-entry__compact">{t('G-02 Raise customer satisfaction to 80', 'رفع رضا المتعاملين إلى 80 \u200FG-02')}<Badge tone="success">{t('Cut-off · In progress', 'تاريخ القطع، قيد التنفيذ')}</Badge></div>}
    </EditionTimelineEntry>
  );
}
export function EditionTimelineEntrySample({ type, t }: { type: EditionTimelineEntryVariantProps['type']; t: T }) {
  return <ul style={{ margin: 0, padding: 0 }}><EditionEntry type={type} t={t} q={type === 'notEnded' ? 4 : 3} /></ul>;
}
