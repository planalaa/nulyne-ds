import type { HTMLAttributes, ReactNode } from 'react';
import { cx } from '../../components/shared/cx';
import './RoadmapGroup.css';

export interface RoadmapGroupProps extends HTMLAttributes<HTMLDivElement> {
  /** Figma `label` / `labelAr`. */
  label: ReactNode;
}

/** A group header in a RoadmapChart (a row header for the bars under it). */
export function RoadmapGroup({ label, className, ...rest }: RoadmapGroupProps) {
  return <div role="heading" aria-level={3} className={cx('nl-roadmap-group', className)} {...rest}>{label}</div>;
}
