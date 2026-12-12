import type { HTMLAttributes, ReactNode } from 'react';
import { cx } from '../shared/cx';
import type { GapCardVariantProps } from './GapCard.variants';
import './GapCard.css';

export interface GapCardProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  /** Figma `title` / `titleAr`. */
  title?: ReactNode;
  /** Figma `hasPriority`; handoff `priority`: the Badge above the title. */
  priority?: ReactNode;
  /** Figma `sections` slot: section boxes (default) or BulletItems (compact). */
  children?: ReactNode;
  /** Handoff `tags`: Badge row in the footer. */
  tags?: ReactNode;
  /** Handoff `scores`: Current / Target / Gap Badges in the footer. */
  scores?: ReactNode;
  /** Figma `layout`. */
  layout?: GapCardVariantProps['layout'];
  /** Figma `tone`: the compact heading colour. */
  tone?: GapCardVariantProps['tone'];
}

export function GapCard({ title, priority, children, tags, scores, layout = 'default', tone = 'neutral', className, ...rest }: GapCardProps) {
  return (
    <article className={cx('nl-gap-card', `nl-gap-card--${layout}`, `nl-gap-card--${tone}`, className)} {...rest}>
      {layout === 'default' ? (
        <header className="nl-gap-card__header">
          {priority}
          <h3 className="nl-gap-card__title">{title}</h3>
        </header>
      ) : (
        <h3 className="nl-gap-card__overline">{title}</h3>
      )}
      <div className="nl-gap-card__sections">{children}</div>
      {layout === 'default' && (tags || scores) && (
        <footer className="nl-gap-card__footer">
          {tags && <div className="nl-gap-card__row">{tags}</div>}
          {scores && <div className="nl-gap-card__row">{scores}</div>}
        </footer>
      )}
    </article>
  );
}

/** A section box in a default GapCard: heading + content. */
export function GapCardSection({ heading, children }: { heading: ReactNode; children?: ReactNode }) {
  return (
    <section className="nl-gap-card__section">
      <h4 className="nl-gap-card__section-heading">{heading}</h4>
      {children}
    </section>
  );
}
