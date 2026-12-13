import type { ReactNode } from 'react';
import { cx } from '../../components/shared/cx';
import { Panel, type PanelProps } from '../Panel';
import type { DetailSectionVariantProps } from './DetailSection.variants';
import './DetailSection.css';

export interface DetailSectionProps extends Omit<PanelProps, 'density' | 'children'> {
  /** Figma `columns`. */
  columns?: DetailSectionVariantProps['columns'];
  /** Figma `content` slot: DetailItems. */
  children: ReactNode;
}

/** Handoff §7 DetailSection: DetailItems in a <dl> grid inside a comfortable Panel. */
export function DetailSection({ columns = 2, children, className, ...rest }: DetailSectionProps) {
  return (
    <Panel density="comfortable" className={cx('nl-detail-section', className)} {...rest}>
      <dl className={cx('nl-detail-section__grid', `nl-detail-section__grid--${columns}`)}>{children}</dl>
    </Panel>
  );
}
