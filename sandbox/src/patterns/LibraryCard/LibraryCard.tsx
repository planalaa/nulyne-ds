import type { ReactNode } from 'react';
import { Card, type CardProps } from '../../components/Card';
import { CardActions } from '../../components/CardActions';
import { CardHeader } from '../../components/CardHeader';
import { CardMeta } from '../../components/CardMeta';
import { CardText } from '../../components/CardText';
import { cx } from '../../components/shared/cx';
import type { LibraryCardVariantProps } from './LibraryCard.variants';
import './LibraryCard.css';

export interface LibraryCardProps extends Omit<CardProps, 'title' | 'children'> {
  /** Figma `kind`: pillar, model, scoreScale, levelScale, template (same order of parts, handoff §7). */
  kind?: LibraryCardVariantProps['kind'];
  title: ReactNode;
  /** Status and source Badges (e.g. Draft · Built-in) under the title. Not in `template`. */
  badges?: ReactNode;
  /** pillar, model, template. */
  description?: ReactNode;
  /** pillar: tag Badges. */
  tags?: ReactNode;
  /** Counts and dates: CardMetaItems (model, scoreScale, template), outline Badges (pillar) or a list of LevelItems (levelScale). */
  meta?: ReactNode;
  /** "Created By:" label and name, as two elements (the name is text.primary). */
  createdBy?: ReactNode;
  updated?: ReactNode;
  /** The action: a full-width lg Button, or for `template` the secondary sm "Use" Button beside the counts. */
  action: ReactNode;
  /** template: the preview image (the area is bg.neutralSubtle without one). */
  image?: ReactNode;
  onMenu?: () => void;
}

/**
 * Handoff §7 LibraryCard: one library item as a Card in a CardGrid. Separators are 1px section borders in
 * border.divider (17 Dec): pillar solid below the description + tags; model dashed above Created By and the action;
 * scoreScale, levelScale and template dashed above the action / footer. No Divider element.
 */
export function LibraryCard({ kind = 'pillar', title, badges, description, tags, meta, createdBy, updated, action, image, onMenu, className, ...rest }: LibraryCardProps) {
  const metaRow = meta && (kind === 'levelScale' ? <div className="nl-library-card__levels">{meta}</div> : kind === 'pillar' ? <div className="nl-library-card__row nl-library-card__counts">{meta}</div> : <CardMeta className="nl-library-card__meta">{meta}</CardMeta>);
  return (
    <Card className={cx('nl-library-card', `nl-library-card--${kind}`, className)} {...rest}>
      {kind === 'template' && <div className="nl-library-card__image">{image}</div>}
      <CardHeader className="nl-library-card__header" title={title} hasMenu onMenu={onMenu} />
      {kind !== 'template' && badges && <div className="nl-library-card__row nl-library-card__badges">{badges}</div>}
      {description && <CardText className="nl-library-card__text">{description}</CardText>}
      {tags && <div className="nl-library-card__row nl-library-card__tags">{tags}</div>}
      {kind === 'template' ? (
        <div className="nl-library-card__footer">
          {metaRow}
          {action}
        </div>
      ) : (
        <>
          {metaRow}
          {(createdBy || updated) && (
            <div className="nl-library-card__info">
              {createdBy && <span className="nl-library-card__created-by">{createdBy}</span>}
              {updated && <span>{updated}</span>}
            </div>
          )}
          <CardActions className="nl-library-card__actions">{action}</CardActions>
        </>
      )}
    </Card>
  );
}
