import { Badge } from '../../components/Badge';
import { Button } from '../../components/Button';
import { SourcedBullet } from '../AnalysisCard/SourcedBullet';
import { AnalysisDetail } from './AnalysisDetail';
import type { AnalysisDetailVariantProps } from './AnalysisDetail.variants';

type T = (en: string, ar: string) => string;
/** Figma sample, word for word. Arabic from Figma where it exists (header, meta, summary, headings), the rest our own. */
export function AnalysisDetailSample({ mode, t }: { mode: AnalysisDetailVariantProps['mode']; t: T }) {
  const gaps: [string, string][] = [['Progress is 74% against 100% planned, a 26-point cumulative gap, up from 16 points at the end of the previous period.', 'التقدّم 74% مقابل 100% مخطّط، أي فجوة تراكمية من ٢٦ نقطة، ارتفاعًا من ١٦ نقطة في نهاية الفترة السابقة.'], ['The planned end date (30 Sep 2026) has passed with 24% of the scope still open, mainly the payments and appointments services.', 'انقضى تاريخ الانتهاء المخطّط (٣٠ سبتمبر ٢٠٢٦) وما زال 24% من النطاق مفتوحًا، أساسًا خدمتا المدفوعات والمواعيد.'], ['Budget spent (88% of plan) is ahead of delivered progress (74%).', 'الإنفاق (88% من الخطة) يسبق التقدّم المُنجز (74%).']];
  const recs: [string, string][] = [['Set a revised end date and confirm the remaining scope; if the delay is accepted, update the project dates through a change package.', 'حدّد تاريخ انتهاء معدّلًا وأكّد النطاق المتبقي؛ وإذا قُبل التأخير، حدّث تواريخ المشروع عبر حزمة تغيير.'], ['Review spending against delivered scope before releasing further budget.', 'راجع الإنفاق مقابل النطاق المُنجز قبل صرف ميزانية إضافية.']];
  return (
    <AnalysisDetail
      mode={mode}
      code={t('P-01', '\u200FP-01')}
      title={t('Digital service portal', 'بوابة الخدمات الرقمية')}
      meta={<>
        <span className="nl-analysis-detail__meta-item">{t('Status on 30 Sep 2026', 'الحالة في ٣٠ سبتمبر ٢٠٢٦')}<Badge tone="error">{t('Delayed', 'متأخر')}</Badge><Badge tone="error">{t('Overdue', 'تجاوز الموعد')}</Badge></span>
        <span className="nl-analysis-detail__meta-item">{t('Performance', 'الأداء')}<Badge variant="outline" tone="error">68%</Badge></span>
        <span className="nl-analysis-detail__meta-item">{t('Start', 'البداية')} <strong>{t('1 Jul 2025', '١ يوليو ٢٠٢٥')}</strong></span>
        <span className="nl-analysis-detail__meta-item">{t('End', 'النهاية')} <strong>{t('30 Sep 2026', '٣٠ سبتمبر ٢٠٢٦')}</strong></span>
      </>}
      source={<><Badge tone="success">{t('AI-edited', 'معدّل بالذكاء الاصطناعي')}</Badge><Badge tone="info">{t('As of 30 Sep 2026', 'حتى ٣٠ سبتمبر ٢٠٢٦')}</Badge></>}
      summary={{ heading: t('Summary', 'الملخص'), content: <p>{t('Digital service portal is delayed on 30 Sep 2026. Progress is 74% against 100% planned, 26 points behind plan. 88% of the budget is spent.', 'بوابة الخدمات الرقمية متأخرة في ٣٠ سبتمبر ٢٠٢٦. التقدّم 74% مقابل 100% مخطّط، أي متأخر ٢٦ نقطة عن الخطة. وأُنفق 88% من الميزانية.')}</p> }}
      gaps={{ heading: t('Gaps · 3', 'الفجوات (٣)'), content: <ul>{gaps.map(([en, ar]) => <SourcedBullet key={en}>{t(en, ar)}</SourcedBullet>)}</ul> }}
      recommendations={{ heading: t('Recommendations · 2', 'التوصيات (٢)'), content: <ul>{recs.map(([en, ar]) => <SourcedBullet key={en}>{t(en, ar)}</SourcedBullet>)}</ul> }}
      actions={<><Button variant="neutral" size="sm">{t('Edit', 'تعديل')}</Button><Button variant="neutral" size="sm">{t('Regenerate', 'إعادة التوليد')}</Button></>}
      endActions={<Button variant="neutral" size="sm">{t('Clear', 'مسح')}</Button>}
    />
  );
}
