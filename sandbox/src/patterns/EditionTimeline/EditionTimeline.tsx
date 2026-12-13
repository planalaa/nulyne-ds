import '../../components/shared/VisuallyHidden.css';
import { useId, type HTMLAttributes, type ReactNode } from 'react';
import { cx } from '../../components/shared/cx';
import './EditionTimeline.css';

type JumpStatus = 'published' | 'notPublished' | 'notEnded';

export interface EditionTimelineProps extends HTMLAttributes<HTMLElement> {
  /** Names the timeline. */
  label: string;
  /** "Jump to an edition" strip: label, year and one link per period. */
  jumpLabel: ReactNode;
  year: ReactNode;
  jumps: { label: ReactNode; href: string; status: JumpStatus; statusLabel: string }[];
  legend: { status: JumpStatus; label: ReactNode }[];
  /** The year marker above the entries (a solid neutral Badge). */
  yearBadge?: ReactNode;
  /** Figma `entries` slot: EditionTimelineEntries, newest first. */
  children: ReactNode;
}

/** The editions of a strategy over time: a jump strip, then the entries on a rail (ol, newest first). */
export function EditionTimeline({ label, jumpLabel, year, jumps, legend, yearBadge, children, className, ...rest }: EditionTimelineProps) {
  const id = useId();
  return (
    <section aria-label={label} className={cx('nl-edition-timeline', className)} {...rest}>
      <nav className="nl-edition-timeline__jump" aria-labelledby={id}>
        <span id={id} className="nl-edition-timeline__overline">{jumpLabel}</span>
        <span className="nl-edition-timeline__year">{year}</span>
        <ul className="nl-edition-timeline__chips">
          {jumps.map((j, i) => <li key={i}><a className="nl-edition-timeline__chip" href={j.href}><span className={cx('nl-edition-timeline__dot', `nl-edition-timeline__dot--${j.status}`)} aria-hidden="true" />{j.label}<span className="nl-visually-hidden">, {j.statusLabel}</span></a></li>)}
        </ul>
        <ul className="nl-edition-timeline__legend" aria-hidden="true">
          {legend.map((l) => <li key={l.status}><span className={cx('nl-edition-timeline__dot', `nl-edition-timeline__dot--${l.status}`)} />{l.label}</li>)}
        </ul>
      </nav>
      {yearBadge}
      <ol className="nl-edition-timeline__entries">{children}</ol>
    </section>
  );
}
