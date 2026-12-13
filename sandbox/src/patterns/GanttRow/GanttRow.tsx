import { ChevronDown, ChevronRight } from 'lucide-react';
import type { HTMLAttributes, ReactNode } from 'react';
import { cx } from '../../components/shared/cx';
import type { GanttRowVariantProps } from './GanttRow.variants';
import './GanttRow.css';

export interface GanttRowProps extends Omit<HTMLAttributes<HTMLLIElement>, 'title'> {
  /** Figma `barStyle`: a bar beside the label column (default) or a labelled bar holding the title. */
  barStyle?: GanttRowVariantProps['barStyle'];
  /** Figma `rowType`: initiatives disclose their projects; projects are indented. */
  rowType?: GanttRowVariantProps['rowType'];
  /** Figma `status`: the colour of the done part and the progress value. */
  status?: GanttRowVariantProps['status'];
  /** Figma `isExpanded` (initiatives) + `onToggle`. */
  isExpanded?: boolean;
  onToggle?: () => void;
  /** Figma `title` / `titleAr`, `caption` (type · dates), `hasMeta` + `meta` (labelled bars). */
  title: ReactNode;
  caption?: ReactNode;
  meta?: ReactNode;
  /** Figma `progress`: completion 0–100 (Latin, shown with %). */
  progress: number;
  /** Where the bar starts and ends on the track, 0–1 (from the chart's time scale). */
  start: number;
  end: number;
}

/** One row of a GanttChart roadmap (li). Bar geometry comes from start / end; the done part is progress % of the bar. */
export function GanttRow({ barStyle = 'default', rowType = 'initiative', status = 'success', isExpanded = false, onToggle, title, caption, meta, progress, start, end, className, ...rest }: GanttRowProps) {
  const bar = { insetInlineStart: `${start * 100}%`, inlineSize: `${(end - start) * 100}%` };
  const Chevron = isExpanded ? ChevronDown : ChevronRight;
  const cls = cx('nl-gantt-row', `nl-gantt-row--${barStyle}`, `nl-gantt-row--${rowType}`, `nl-gantt-row--${status}`, className);
  if (barStyle === 'labelled') {
    return (
      <li className={cls} {...rest}>
        <span className="nl-gantt-row__track">
          <span className="nl-gantt-row__bar" style={bar}>
            <span className="nl-gantt-row__content">
              <span className="nl-gantt-row__title">{title}</span>
              {meta && <span className="nl-gantt-row__meta">{meta}</span>}
              <span className="nl-gantt-row__value">{progress}%</span>
            </span>
            <span className="nl-gantt-row__line" aria-hidden="true"><span style={{ inlineSize: `${progress}%` }} /></span>
          </span>
        </span>
      </li>
    );
  }
  const text = (
    <span className="nl-gantt-row__text">
      <span className="nl-gantt-row__title">{title}</span>
      {caption && <span className="nl-gantt-row__caption">{caption}</span>}
    </span>
  );
  return (
    <li className={cls} {...rest}>
      <span className="nl-gantt-row__label">
        {rowType === 'initiative' ? (
          <button type="button" className="nl-gantt-row__toggle" aria-expanded={isExpanded} onClick={onToggle}>
            <Chevron className="nl-gantt-row__chevron" aria-hidden="true" />
            {text}
          </button>
        ) : text}
      </span>
      <span className="nl-gantt-row__value">{progress}%</span>
      <span className="nl-gantt-row__track" aria-hidden="true">
        <span className="nl-gantt-row__planned" style={bar}><span className="nl-gantt-row__actual" style={{ inlineSize: `${progress}%` }} /></span>
      </span>
    </li>
  );
}
