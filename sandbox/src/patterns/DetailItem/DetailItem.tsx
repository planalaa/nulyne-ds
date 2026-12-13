import type { HTMLAttributes, ReactNode } from 'react';
import { cx } from '../../components/shared/cx';
import type { DetailItemVariantProps } from './DetailItem.variants';
import './DetailItem.css';

export interface DetailItemProps extends HTMLAttributes<HTMLDivElement> {
  /** Figma `label` / `labelAr` (dt). */
  label: ReactNode;
  /** The value (dd): text, or the exposed Badge / Link / RatingDisplay for those value types. */
  children?: ReactNode;
  /** Figma `valueType`: score shows `score` + `scoreMax` + `level`; textBadge shows text + `badge`. */
  valueType?: DetailItemVariantProps['valueType'];
  /** Figma `score` / `scoreAr`, `scoreMax` / `scoreMaxAr` (Latin), `hasLevel` → `level` Badge. */
  score?: string;
  scoreMax?: string;
  level?: ReactNode;
  /** textBadge: the Badge after the text. */
  badge?: ReactNode;
  /** Figma `hasNote` + `note` / `noteAr` (inline highlight: a forecast at the end). */
  note?: ReactNode;
  /** Figma `layout`. */
  layout?: DetailItemVariantProps['layout'];
  /** Figma `surface`: highlight = bg.infoSubtle box. */
  surface?: DetailItemVariantProps['surface'];
  /** Figma `hasDivider` (inline rows). */
  hasDivider?: boolean;
}

/** Handoff §7 DetailItem: a dt / dd pair; put it in a <dl> (DetailSection does). */
export function DetailItem({ label, children, valueType = 'text', score, scoreMax, level, badge, note, layout = 'stacked', surface = 'default', hasDivider = layout === 'inline', className, ...rest }: DetailItemProps) {
  const value =
    valueType === 'score' ? (
      <span className="nl-detail-item__score-row">
        <span className="nl-detail-item__score">{score}</span>
        {scoreMax && <span className="nl-detail-item__score-max">{scoreMax}</span>}
        {level}
      </span>
    ) : valueType === 'textBadge' ? (
      <span className="nl-detail-item__text-badge">{children}{badge}</span>
    ) : (
      children
    );
  // dt / dd sit directly in this div, so a <dl> parent is valid; the inline divider is a border (a <dl> div may hold only dt / dd).
  return (
    <div className={cx('nl-detail-item', `nl-detail-item--${layout}`, `nl-detail-item--${valueType}`, surface === 'highlight' && 'nl-detail-item--highlight', layout === 'inline' && hasDivider && surface === 'default' && 'nl-detail-item--divided', className)} {...rest}>
      <dt className="nl-detail-item__label">{label}</dt>
      <dd className="nl-detail-item__value">{value}</dd>
      {note && <dd className="nl-detail-item__note">{note}</dd>}
    </div>
  );
}
