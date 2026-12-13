import type { ReactNode } from 'react';
import { Card, type CardProps } from '../../components/Card';
import { CardActions } from '../../components/CardActions';
import { CardHeader } from '../../components/CardHeader';
import { CardText } from '../../components/CardText';
import { cx } from '../../components/shared/cx';
import type { LibraryCardVariantProps } from './LibraryCard.variants';
import './LibraryCard.css';

export interface LibraryCardProps extends Omit<CardProps, 'title' | 'children'> {
  /** Figma `kind`: pillar, model, scoreScale, levelScale (same order of parts, handoff §7). */
  kind?: LibraryCardVariantProps['kind'];
  title: ReactNode;
  /** Status and source Badges (e.g. Draft · Built-in) under the title. */
  badges?: ReactNode;
  description?: ReactNode;
  /** pillar: tag Badges. */
  tags?: ReactNode;
  /** Counts and dates: CardMeta, or a list of LevelItems for levelScale. */
  meta?: ReactNode;
  /** "Created By …" / "Updated 2d ago". */
  createdBy?: ReactNode;
  updated?: ReactNode;
  /** The one full-width action (Preview / Start Assessment / View). */
  action: ReactNode;
  onMenu?: () => void;
}

/** Handoff §7 LibraryCard: one library item as a Card in a CardGrid. */
export function LibraryCard({ kind = 'pillar', title, badges, description, tags, meta, createdBy, updated, action, onMenu, className, ...rest }: LibraryCardProps) {
  return (
    <Card className={cx('nl-library-card', `nl-library-card--${kind}`, className)} {...rest}>
      <CardHeader title={title} badge={badges && <span className="nl-library-card__badges">{badges}</span>} hasMenu onMenu={onMenu} />
      {description && <CardText>{description}</CardText>}
      {tags && <div className="nl-library-card__row">{tags}</div>}
      {meta && <div className="nl-library-card__row">{meta}</div>}
      {(createdBy || updated) && (
        <div className="nl-library-card__footer">
          {createdBy && <span>{createdBy}</span>}
          {updated && <span>{updated}</span>}
        </div>
      )}
      <CardActions>{action}</CardActions>
    </Card>
  );
}
