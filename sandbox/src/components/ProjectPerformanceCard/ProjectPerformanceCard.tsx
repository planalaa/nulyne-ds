import { Gauge, Target } from 'lucide-react';
import type { ReactNode } from 'react';
import { Card, type CardProps } from '../Card';
import { CardDivider } from '../CardDivider';
import { CardHeader } from '../CardHeader';
import { CardMeta } from '../CardMeta';
import { CardMetaItem } from '../CardMetaItem';
import { CardText } from '../CardText';
import { cx } from '../shared/cx';
import { useIsRtl } from '../shared/useIsRtl';
import type { ProjectPerformanceCardVariantProps } from './ProjectPerformanceCard.variants';
import './ProjectPerformanceCard.css';

export interface ProjectPerformanceCardProps extends Omit<CardProps, 'title' | 'children'> {
  /** Project name (CardHeader title). */
  title: ReactNode;
  /** Status Badge under the title (CardHeader badge, below). */
  status?: ReactNode;
  /** Parent path, e.g. "Pillar › Goal" (CardText description). */
  parent?: ReactNode;
  /** Planned value, e.g. "70%" (Latin digits). */
  planned: string;
  /** Actual value, e.g. "64%". */
  actual: string;
  /** Achievement value, e.g. "91%". */
  achievement: string;
  /** Figma `achievementTone`: the achievement value colour. */
  achievementTone?: ProjectPerformanceCardVariantProps['achievementTone'];
}

/** Handoff 9 Dec (StrategyAnalysis performance tab). Built from Card parts; labels are fixed copy. */
export function ProjectPerformanceCard({ title, status, parent, planned, actual, achievement, achievementTone = 'success', className, ...rest }: ProjectPerformanceCardProps) {
  const [ref, isRtl] = useIsRtl<HTMLDivElement>();
  const l = isRtl ? { planned: 'المخطط', actual: 'الفعلي', achievement: 'نسبة التحقيق' } : { planned: 'Planned', actual: 'Actual', achievement: 'Achievement' };
  return (
    <Card className={cx('nl-project-performance-card', className)} {...rest}>
      <CardHeader title={title} badge={status} badgePosition="below" />
      {parent && <CardText>{parent}</CardText>}
      <CardDivider />
      <CardMeta>
        <CardMetaItem icon={Target} label={`${l.planned} ${planned}`} />
        <CardMetaItem icon={Gauge} label={`${l.actual} ${actual}`} />
      </CardMeta>
      <div ref={ref} className="nl-project-performance-card__achievement">
        <span className="nl-project-performance-card__label">{l.achievement}</span>
        <span className={cx('nl-project-performance-card__value', `nl-project-performance-card__value--${achievementTone}`)}>{achievement}</span>
      </div>
    </Card>
  );
}
