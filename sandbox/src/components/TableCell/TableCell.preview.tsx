import { CircleCheck } from 'lucide-react';
import { Badge } from '../Badge';
import { Button } from '../Button';
import { EntityTag } from '../EntityTag';
import { Link } from '../Link';
import { StatusTrend } from '../StatusTrend';
import { TableCell } from './TableCell';
import type { TableCellVariantProps } from './TableCell.variants';

/** Sample content per type, for stories and the Components page. Arabic samples are our own; scores stay Latin. */
export function TableCellSample({ p, t }: { p: TableCellVariantProps; t: (en: string, ar: string) => string }) {
  const name = t('Emma Dubois', 'إيما دوبوا');
  const tone = p.captionTone === 'error' ? 'error' : p.captionTone === 'warning' ? 'warning' : 'success';
  const common = { type: p.type, align: p.align, isSelected: p.isSelected, captionTone: p.captionTone };
  switch (p.type) {
    case 'avatar':
    case 'twoLine':
      return <TableCell {...common} title={name} subtitle="emma@example.com" />;
    case 'badge':
      return <TableCell {...common} badge={<Badge tone={tone}>{t('Approved', 'معتمد')}</Badge>} caption={p.captionTone === 'secondary' ? undefined : t('By: Strategy Office · Khalid Nasser', 'بواسطة: مكتب الاستراتيجية، خالد ناصر')} />;
    case 'progress':
      return <TableCell {...common} progress={75} fieldLabel={t('Completion', 'نسبة الإنجاز')} />;
    case 'checkbox':
      return <TableCell {...common} checkboxLabel={t('Select row', 'تحديد الصف')} />;
    case 'score':
      return <TableCell {...common} score="3.8" scoreMax={t('out of 5', 'من 5')} />;
    case 'scoreLevel':
      return <TableCell {...common} score="3.8" level={t('Operator', 'مشغّل')} />;
    case 'select':
      return <TableCell {...common} fieldLabel={t('Role', 'الدور')} value="lead" options={[{ value: 'lead', label: t('Assessment Lead', 'قائد التقييم') }, { value: 'member', label: t('Member', 'عضو') }]} onDelete={() => {}} />;
    case 'input':
      return <TableCell {...common} fieldLabel={t('Target value', 'القيمة المستهدفة')} value="85" suffix={t('%', '٪')} />;
    case 'icon':
      return <TableCell {...common} icon={CircleCheck} iconLabel={t('Mapped', 'مرتبط')} />;
    case 'entity':
      return <TableCell {...common} title={name} tags={<><EntityTag type="pillar" label="P3" /><EntityTag type="goal" label="G1" /></>} />;
    case 'link':
      return <TableCell {...common}><Link href="#">{t('Open', 'فتح')}</Link></TableCell>;
    case 'progressDetail':
      return <TableCell {...common} text="72%" progress={72} fieldLabel={t('KPIs on track', 'المؤشرات على المسار')} caption={t('18 of 25 KPIs on track', '١٨ من ٢٥ مؤشراً على المسار')} />;
    case 'button':
      return <TableCell {...common}><Button variant="neutral" size="sm">{t('View', 'عرض')}</Button></TableCell>;
    case 'trend':
      return <TableCell {...common}><StatusTrend statuses={['success', 'warning', 'success']} label={t('Last 3 periods: on track, delayed, on track', 'آخر ٣ فترات: على المسار، متأخر، على المسار')} /></TableCell>;
    case 'labeledText':
      return <TableCell {...common} caption={t('By: Strategy Office · Khalid Nasser', 'بواسطة: مكتب الاستراتيجية، خالد ناصر')} text={t('Human resources', 'الموارد البشرية')} />;
    default:
      return <TableCell {...common} text={t('Human resources', 'الموارد البشرية')} />;
  }
}
