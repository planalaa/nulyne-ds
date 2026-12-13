import { Badge } from '../../components/Badge';
import { QuestionItem } from '../QuestionItem';
import { GroupedListGroup } from './GroupedListGroup';

/** Figma sample (Arabic questions are our own). */
export function GroupedListGroupSample({ t, isExpanded = true, onExpandedChange, title, n = 4 }: { t: (en: string, ar: string) => string; isExpanded?: boolean; onExpandedChange?: (v: boolean) => void; title?: string; n?: number }) {
  const qs: [string, string][] = [['What do you do?', 'ماذا تفعل؟'], ['What do you need to succeed?', 'ماذا تحتاج لتنجح؟'], ['Why do you do it?', 'لماذا تفعل ذلك؟'], ['What problem are you solving?', 'ما المشكلة التي تحلها؟']];
  return (
    <GroupedListGroup title={title ?? t('General Questions', 'أسئلة عامة')} count={<Badge tone="info">{t(`${n} Questions`, `${n.toLocaleString('ar-EG')} أسئلة`)}</Badge>} isExpanded={isExpanded} onExpandedChange={onExpandedChange}>
      {qs.slice(0, n).map(([en, ar], i) => <QuestionItem key={i} number={`Q${i + 1}`} badge={<Badge>{t('System generated', 'مُنشأ تلقائياً')}</Badge>} text={t(en, ar)} />)}
    </GroupedListGroup>
  );
}
