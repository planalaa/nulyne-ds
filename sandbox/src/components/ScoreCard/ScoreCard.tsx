import type { LucideIcon } from 'lucide-react';
import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { CircularProgress } from '../CircularProgress';
import { cx } from '../shared/cx';
import type { ScoreCardVariantProps } from './ScoreCard.variants';
import './ScoreCard.css';

export interface ScoreCardProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'title'> {
  /** Figma `title` / `titleAr`. */
  title: ReactNode;
  /** The score in the ring, e.g. "4.2" (Latin), and its fill 0–100. */
  score: string;
  progress: number;
  /** Level Badge (success / accent / error by tone, handoff 22 Nov). */
  level?: ReactNode;
  /** Figma `hasMeta`: meta items with a 16px icon. */
  meta?: { icon: LucideIcon; label: ReactNode }[];
  /** Figma `tone`: drives the ring. */
  tone?: ScoreCardVariantProps['tone'];
  /** Figma `state=selected` (list–detail: the open pillar). */
  isSelected?: boolean;
}

/** Handoff §5 ScoreCard: a list item that opens its detail, so a button with `aria-pressed`. */
export function ScoreCard({ title, score, progress, level, meta, tone = 'neutral', isSelected = false, type = 'button', className, ...rest }: ScoreCardProps) {
  return (
    <button type={type} aria-pressed={isSelected} className={cx('nl-score-card', isSelected && 'nl-score-card--selected', className)} {...rest}>
      <CircularProgress size="md" tone={tone} value={progress} label={score} aria-hidden="true" />
      <span className="nl-score-card__content">
        {level}
        <span className="nl-score-card__title">{title}</span>
        {meta && meta.length > 0 && (
          <span className="nl-score-card__meta">
            {meta.map(({ icon: Icon, label }, i) => (
              <span key={i} className="nl-score-card__meta-item">
                <Icon className="nl-score-card__meta-icon" aria-hidden="true" />
                {label}
              </span>
            ))}
          </span>
        )}
      </span>
    </button>
  );
}
