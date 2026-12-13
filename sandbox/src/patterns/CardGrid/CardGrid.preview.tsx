import { ChevronRight, Calendar, Users } from 'lucide-react';
import { Badge } from '../../components/Badge';
import { Card } from '../../components/Card';
import { CardActions } from '../../components/CardActions';
import { CardDivider } from '../../components/CardDivider';
import { CardHeader } from '../../components/CardHeader';
import { CardMeta } from '../../components/CardMeta';
import { CardMetaItem } from '../../components/CardMetaItem';
import { CardProgress } from '../../components/CardProgress';
import { CardText } from '../../components/CardText';
import { Button } from '../../components/Button';
import { Pagination } from '../../components/Pagination';
import { CardGrid } from './CardGrid';

/** Figma sample: "Q2 2026 Organizational Assessment" cards. */
export function CardGridSample({ columns, t }: { columns: 2 | 3; t: (en: string, ar: string) => string }) {
  const card = (i: number) => (
    <Card key={i}>
      <CardHeader title={t('Q2 2026 Organizational Assessment', 'التقييم المؤسسي للربع الثاني 2026')} badge={<Badge tone="info">{t('In Progress', 'قيد التنفيذ')}</Badge>} hasMenu />
      <CardText>{t('NOMA Maturity Model', 'نموذج نضج NOMA')}</CardText>
      <CardMeta><CardMetaItem icon={Calendar} label={t('Apr 1 – Jun 30, 2026', '١ أبريل – ٣٠ يونيو ٢٠٢٦')} /><CardMetaItem icon={Users} label={t('24 participants', '٢٤ مشاركاً')} /></CardMeta>
      <CardProgress label={t('Completion', 'نسبة الإنجاز')} value={60} />
      <CardDivider />
      <CardActions><Button variant="secondary" size="lg" hasTrailingIcon trailingIcon={ChevronRight}>{t('View details', 'عرض التفاصيل')}</Button></CardActions>
    </Card>
  );
  return <CardGrid columns={columns} label={t('Assessments', 'التقييمات')} pagination={<Pagination page={1} pageCount={12} />}>{[0, 1, 2, 3].slice(0, columns === 3 ? 3 : 4).map(card)}</CardGrid>;
}
