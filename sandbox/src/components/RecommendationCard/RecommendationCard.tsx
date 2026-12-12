import { Fragment, type HTMLAttributes, type ReactNode } from 'react';
import { Badge } from '../Badge';
import { cx } from '../shared/cx';
import './RecommendationCard.css';

export interface RecommendationCardProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  /** Figma `title` / `titleAr`. */
  title?: ReactNode;
  /** Figma `hasTags`; handoff `tags`: Badges joined by "-". */
  tags?: ReactNode[];
  /** Figma `bullets` slot: BulletItems in a <ul>. */
  children?: ReactNode;
}

export function RecommendationCard({ title, tags, children, className, ...rest }: RecommendationCardProps) {
  return (
    <article className={cx('nl-recommendation-card', className)} {...rest}>
      {tags && tags.length > 0 && (
        <div className="nl-recommendation-card__tags">
          {tags.map((t, i) => (
            <Fragment key={i}>
              {i > 0 && (
                <span className="nl-recommendation-card__separator" aria-hidden="true">
                  -
                </span>
              )}
              <Badge>{t}</Badge>
            </Fragment>
          ))}
        </div>
      )}
      <h3 className="nl-recommendation-card__title">{title}</h3>
      <ul className="nl-recommendation-card__bullets">{children}</ul>
    </article>
  );
}
