import { Box, Calendar, CircleQuestionMark, Layers } from 'lucide-react';
import { Badge } from '../../components/Badge';
import { Button } from '../../components/Button';
import { CardMetaItem } from '../../components/CardMetaItem';
import { LevelItem } from '../LevelItem';
import { LibraryCard } from './LibraryCard';
import type { LibraryCardVariantProps } from './LibraryCard.variants';

/** Figma samples per kind (Arabic from Figma where shown). */
export function LibraryCardSample({ kind, t }: { kind: LibraryCardVariantProps['kind']; t: (en: string, ar: string) => string }) {
  const builtIn = <Badge tone="info">{t('Built-in', 'مدمج')}</Badge>;
  if (kind === 'pillar')
    return <LibraryCard kind="pillar" title={t('Security', 'الأمن')} badges={<><Badge tone="warning">{t('Draft', 'مسودة')}</Badge>{builtIn}</>} description={t('Information security and data protection assessment pillar', 'محور تقييم أمن المعلومات وحماية البيانات')} tags={<>{[t('Security', 'الأمن'), t('Compliance', 'الامتثال'), t('IT', 'تقنية المعلومات')].map((x) => <Badge key={x} tone="info">{x}</Badge>)}</>} meta={<><Badge variant="outline" hasLeadingIcon leadingIcon={Box}>{t('0 Dimensions', '0 أبعاد')}</Badge><Badge variant="outline" hasLeadingIcon leadingIcon={CircleQuestionMark}>{t('2 Questions', 'سؤالان')}</Badge></>} createdBy={<><span>{t('Created By:', 'أنشأه:')}</span><span>{t('Organisation A', 'الجهة أ')}</span></>} updated={t('Updated 2d ago', 'آخر تحديث قبل يومين')} action={<Button variant="secondary" size="lg">{t('Preview', 'معاينة')}</Button>} />;
  if (kind === 'model')
    return <LibraryCard kind="model" title={t('CMMI Development v2.0', 'تطوير CMMI الإصدار 2.0')} badges={<><Badge tone="warning">{t('Draft', 'مسودة')}</Badge>{builtIn}</>} description={t('Capability Maturity Model Integration for Development.', 'نموذج تكامل نضج القدرات للتطوير.')} meta={<><CardMetaItem icon={Layers} label={t('7 Pillars', '7 محاور')} /><CardMetaItem icon={CircleQuestionMark} label={t('150 Questions', '150 سؤالاً')} /></>} createdBy={<><span>{t('Created By:', 'أنشأه:')}</span><span>{t('Organisation A', 'الجهة أ')}</span></>} updated={t('Updated 2d ago', 'آخر تحديث قبل يومين')} action={<Button variant="secondary" size="lg">{t('Start Assessment', 'بدء التقييم')}</Button>} />;
  if (kind === 'scoreScale')
    return <LibraryCard kind="scoreScale" title={t('Yes/No Binary', 'نعم/لا ثنائي')} badges={<><Badge tone="warning">{t('Fixed Values', 'قيم ثابتة')}</Badge>{builtIn}</>} meta={<CardMetaItem icon={Calendar} label={t('Jan 28, 2026', '28 يناير 2026')} />} action={<Button variant="brandSubtle" size="lg">{t('View', 'عرض')}</Button>} />;
  if (kind === 'template')
    return <LibraryCard kind="template" title={t('CMMI Development v2.0', 'تطوير CMMI الإصدار 2.0')} description={t('Capability Maturity Model Integration for Development.', 'نموذج تكامل نضج القدرات للتطوير.')} meta={<><CardMetaItem icon={Layers} label={t('7 Pillars', '7 محاور')} /><CardMetaItem icon={CircleQuestionMark} label={t('150 Questions', '150 سؤالاً')} /></>} action={<Button variant="secondary" size="sm">{t('Use', 'استخدام')}</Button>} />;
  const levels: [string, string][] = [['Initial (0–20%)', 'أولي (0–20%)'], ['Repeatable (21–40%)', 'قابل للتكرار (21–40%)'], ['Defined (41–60%)', 'محدد (41–60%)'], ['Managed (61–80%)', 'مُدار (61–80%)'], ['Optimized (81–100%)', 'مُحسَّن (81–100%)']];
  return <LibraryCard kind="levelScale" title={t('Organizational Maturity Levels', 'مستويات النضج المؤسسي')} badges={<><Badge tone="info">{t('5 Levels', '5 مستويات')}</Badge>{builtIn}</>} meta={<ul>{levels.map(([en, ar], i) => <LevelItem key={i} level={(i + 1) as 1 | 2 | 3 | 4 | 5} label={t(en, ar)} />)}</ul>} updated={t('Updated 2d ago', 'آخر تحديث قبل يومين')} action={<Button variant="brandSubtle" size="lg">{t('View', 'عرض')}</Button>} />;
}
