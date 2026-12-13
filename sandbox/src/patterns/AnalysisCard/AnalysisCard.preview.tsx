import '../../components/shared/VisuallyHidden.css';
import { ChevronRight } from 'lucide-react';
import { Badge } from '../../components/Badge';
import { Button } from '../../components/Button';
import { TableCell } from '../../components/TableCell';
import { TableHeaderCell } from '../../components/TableHeaderCell';
import { useIsRtl } from '../../components/shared/useIsRtl';
import { AnalysisCard } from './AnalysisCard';
import { SourcedBullet } from './SourcedBullet';

type T = (en: string, ar: string) => string;
const src = (t: T, k: 'm' | 'g' | 'e') => (k === 'm' ? t('Manual', 'يدوي') : k === 'g' ? t('AI-generated', 'مولّد بالذكاء الاصطناعي') : t('AI-edited', 'معدّل بالذكاء الاصطناعي'));

/** Figma sample, word for word. Arabic from Figma for the title, counts, summary and headings; the rest our own. */
export function AnalysisCardSample({ t }: { t: T }) {
  const [ref, isRtl] = useIsRtl<HTMLDivElement>();
  const gaps: [string, string, 'm' | 'g' | 'e'][] = [['Complaint handling time not measured consistently', 'زمن معالجة الشكاوى لا يُقاس بشكل متّسق', 'm'], ['Survey response rate below 10% in branches', 'معدّل الاستجابة للاستبيان أقل من 10% في الفروع', 'g'], ['Satisfaction gap widened to 9 points against target', 'اتّسعت فجوة الرضا إلى ٩ نقاط مقابل المستهدف', 'e']];
  const recs: [string, string, 'm' | 'g' | 'e'][] = [['Set an interim satisfaction target of 75 for Q4', 'تحديد مستهدف رضا مرحلي قدره 75 للربع الرابع', 'g'], ['Unblock the contact-centre consolidation before year end', 'إزالة عوائق دمج مركز الاتصال قبل نهاية العام', 'e'], ['Track waiting time weekly at the steering committee', 'متابعة زمن الانتظار أسبوعيًا في اللجنة التوجيهية', 'm']];
  const rows: [string, string, string, string, string, string, 'error' | 'warning' | 'neutral'][] = [['P-01 Digital service portal', '\u200FP-01 بوابة الخدمات الرقمية', '3 gaps · 3 recs', '٣ فجوات، ٣ توصيات', 'Delayed', 'متأخر', 'error'], ['P-02 Customer journey redesign', '\u200FP-02 إعادة تصميم رحلة المتعامل', '2 gaps · 1 recs', 'فجوتان، توصية واحدة', 'At risk', 'معرّض للخطر', 'warning'], ['P-04 Contact centre consolidation', '\u200FP-04 دمج مركز الاتصال', '4 gaps · 4 recs', '٤ فجوات، ٤ توصيات', 'On hold', 'معلّق', 'neutral']];
  return (
    <div ref={ref}>
      <AnalysisCard
        title={t('G-02 Raise customer satisfaction to 80', 'رفع رضا المتعاملين إلى 80 \u200FG-02')}
        type={<Badge>{t('Goal', 'هدف')}</Badge>}
        counts={t('5 gaps · 4 recs · 5 related projects', '٥ فجوات، ٤ توصيات، ٥ مشاريع مرتبطة')}
        statuses={<><Badge tone="success">{t('Cut-off · In progress', 'تاريخ القطع، قيد التنفيذ')}</Badge><Badge variant="outline" tone="success">{t('Now · In progress', 'الآن، قيد التنفيذ')}</Badge></>}
        summary={t('Satisfaction is 71 against a target of 80, down two points since Q2. The drop is concentrated in contact-centre journeys, where waiting times rose after the consolidation was put on hold.', 'بلغ الرضا 71 مقابل مستهدف 80، بانخفاض نقطتين منذ الربع الثاني. ويتركّز الانخفاض في رحلات مركز الاتصال، حيث ارتفع زمن الانتظار بعد تعليق الدمج.')}
        summaryMore={<Button variant="link" size="sm">{t('Show more', 'عرض المزيد')}</Button>}
        gaps={{ heading: t('Gaps · 5', 'الفجوات (٥)'), list: <ul>{gaps.map(([en, ar, s]) => <SourcedBullet key={en} source={src(t, s)}>{t(en, ar)}</SourcedBullet>)}</ul>, more: <Button variant="link" size="sm">{t('Show 2 more', 'عرض ٢ إضافيين')}</Button> }}
        recommendations={{ heading: t('Recommendations · 4', 'التوصيات (٤)'), list: <ul>{recs.map(([en, ar, s]) => <SourcedBullet key={en} source={src(t, s)}>{t(en, ar)}</SourcedBullet>)}</ul>, more: <Button variant="link" size="sm">{t('Show 1 more', 'عرض ١ إضافي')}</Button> }}
        related={{
          heading: t('Related projects · 5 · on 30 Sep 2026', 'المشاريع المرتبطة (٥) في ٣٠ سبتمبر ٢٠٢٦'),
          action: <Button variant="link" size="sm">{t('Expand all projects', 'توسيع كل المشاريع')}</Button>,
          content: (
            <table>
              <thead><tr><TableHeaderCell><span className="nl-visually-hidden">{t('Expand', 'توسيع')}</span></TableHeaderCell><TableHeaderCell>{t('Project', 'المشروع')}</TableHeaderCell><TableHeaderCell>{t('Analysis', 'التحليل')}</TableHeaderCell><TableHeaderCell>{t('On cut-off', 'في تاريخ القطع')}</TableHeaderCell><TableHeaderCell>{t('Now', 'الآن')}</TableHeaderCell></tr></thead>
              <tbody>{rows.map(([en, ar, a, aa, s, sa, tone]) => (
                <tr key={en}>
                  <TableCell type="icon" icon={ChevronRight} iconLabel={t('Collapsed', 'مطوي')} style={isRtl ? { transform: 'none' } : undefined} />
                  <TableCell text={t(en, ar)} />
                  <TableCell text={t(a, aa)} />
                  <TableCell type="badge" badge={<Badge tone={tone}>{t(s, sa)}</Badge>} />
                  <TableCell type="badge" badge={<Badge tone={tone}>{t(s, sa)}</Badge>} />
                </tr>
              ))}</tbody>
            </table>
          ),
        }}
      />
    </div>
  );
}
