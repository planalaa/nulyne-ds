import type { HTMLAttributes, ReactNode } from 'react';
import { cx } from '../../components/shared/cx';
import type { SplitLayoutVariantProps } from './SplitLayout.variants';
import './SplitLayout.css';

export interface SplitLayoutProps extends HTMLAttributes<HTMLDivElement> {
  /** Figma `split`: listDetail 4 + 8, equal 6 + 6, mainAside 7 + 5 columns. */
  split?: SplitLayoutVariantProps['split'];
  /** Figma `start` / `end` slots. `start` comes first in the DOM (RTL needs nothing extra). */
  start: ReactNode;
  end: ReactNode;
}

/** Handoff §7 SplitLayout: two panes on the 12-column content grid, top-aligned. */
export function SplitLayout({ split = 'listDetail', start, end, className, ...rest }: SplitLayoutProps) {
  return (
    <div className={cx('nl-split-layout', `nl-split-layout--${split}`, className)} {...rest}>
      <div className="nl-split-layout__start">{start}</div>
      <div className="nl-split-layout__end">{end}</div>
    </div>
  );
}
