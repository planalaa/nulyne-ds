import type { HTMLAttributes, ReactNode } from 'react';
import { cx } from '../../components/shared/cx';
import './VisionRoof.css';

export interface VisionRoofProps extends HTMLAttributes<HTMLElement> {
  /** Figma `hasOverline` + `overline`, e.g. "Strategy vision". */
  overline?: ReactNode;
  /** Figma `vision` / `visionAr` (a blockquote; max 560). */
  vision: ReactNode;
  /** Figma `hasMeta` + `period` (title.sm) and `counts` (body.sm). */
  period?: ReactNode;
  counts?: ReactNode;
}

/** Handoff §18 VisionRoof: the bg.brand triangle (CSS clip-path, aria-hidden) with the vision centred 24 above its base. */
export function VisionRoof({ overline, vision, period, counts, className, ...rest }: VisionRoofProps) {
  return (
    <figure className={cx('nl-vision-roof', className)} {...rest}>
      <span className="nl-vision-roof__pediment" aria-hidden="true" />
      <div className="nl-vision-roof__content">
        {overline && <figcaption className="nl-vision-roof__overline">{overline}</figcaption>}
        <blockquote className="nl-vision-roof__vision">{vision}</blockquote>
        {(period || counts) && (
          <div className="nl-vision-roof__meta">
            {period && <span className="nl-vision-roof__period">{period}</span>}
            {counts && <span className="nl-vision-roof__counts">{counts}</span>}
          </div>
        )}
      </div>
    </figure>
  );
}
