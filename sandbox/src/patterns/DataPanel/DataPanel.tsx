import '../../components/shared/VisuallyHidden.css';
import type { ReactNode } from 'react';
import { cx } from '../../components/shared/cx';
import { Panel, type PanelProps } from '../Panel';
import type { DataPanelVariantProps } from './DataPanel.variants';
import './DataPanel.css';

export interface DataPanelProps extends Omit<PanelProps, 'density' | 'children'> {
  /** The FilterBar above the table (stays when empty). */
  filterBar?: ReactNode;
  /** The table: a real <table> of TableHeaderCells and TableCells. */
  children?: ReactNode;
  /** Pagination below, end side (hidden when everything fits). */
  pagination?: ReactNode;
  /** Figma `content`: empty swaps the table and pagination for `empty`. */
  content?: DataPanelVariantProps['content'];
  empty?: ReactNode;
  /** Result count, announced (aria-live) when filters change. */
  resultCount?: string;
}

/** Handoff §7 DataPanel: a compact Panel with FilterBar, table and Pagination. Title only when the page has several sections. */
export function DataPanel({ filterBar, children, pagination, content = 'table', empty, resultCount, className, ...rest }: DataPanelProps) {
  return (
    <Panel density="compact" className={cx('nl-data-panel', className)} {...rest}>
      {filterBar}
      {resultCount && <p className="nl-visually-hidden" aria-live="polite">{resultCount}</p>}
      {content === 'empty' ? empty : (
        <>
          <div className="nl-data-panel__table">{children}</div>
          {pagination && <div className="nl-data-panel__pagination">{pagination}</div>}
        </>
      )}
    </Panel>
  );
}
