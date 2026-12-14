import { Badge } from '../../components/Badge';
import { ResultSummary } from './ResultSummary';

/** Figma sample (the Lorem Ipsum description is Figma test data; replaced with a real sentence, flagged). */
export function ResultSummarySample({ t }: { t: (en: string, ar: string) => string }) {
  return <ResultSummary title={t('Q2 2026 Organizational Assessment', 'التقييم المؤسسي للربع الثاني 2026')} status={<Badge tone="success">{t('Completed', 'مكتمل')}</Badge>} description={t('Results across 7 pillars from 24 participants.', 'نتائج 7 محاور من 24 مشاركاً.')} meta={{ author: t('By: Ahmed Hassan', 'بواسطة: أحمد حسن'), date: t('Result Published: Mar 31, 2026', 'نُشرت النتائج: 31 مارس 2026') }} />;
}
