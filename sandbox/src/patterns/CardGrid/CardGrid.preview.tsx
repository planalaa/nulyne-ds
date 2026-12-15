import type React from 'react';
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
export function CardGridSample({ columns, t, count, style }: { columns: 2 | 3; t: (en: string, ar: string) => string; count?: number; style?: React.CSSProperties }) {
  const card = (i: number) => (
    <Card key={i}>
      <CardHeader title={t('Q2 2026 Organizational Assessment', 'التقييم المؤسسي للربع الثاني 2026')} badge={<Badge tone="info">{t('In Progress', 'قيد التنفيذ')}</Badge>} hasMenu />
      <CardText>{t('NOMA Maturity Model', 'نموذج نضج NOMA')}</CardText>
      <CardMeta><CardMetaItem icon={Calendar} label={t('Apr 1 – Jun 30, 2026', '1 أبريل – 30 يونيو 2026')} /><CardMetaItem icon={Users} label={t('24 participants', '24 مشاركاً')} /></CardMeta>
      <CardProgress label={t('Completion', 'نسبة الإنجاز')} value={60} />
      <CardDivider />
      <CardActions><Button variant="secondary" size="lg" hasTrailingIcon trailingIcon={ChevronRight}>{t('View details', 'عرض التفاصيل')}</Button></CardActions>
    </Card>
  );
  const n = count ?? (columns === 3 ? 3 : 4);
  return <CardGrid columns={columns} label={t('Assessments', 'التقييمات')} style={style} pagination={<Pagination page={1} pageCount={12} />}>{Array.from({ length: n }, (_, i) => card(i))}</CardGrid>;
}
