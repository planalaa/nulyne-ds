import { EllipsisVertical, Eye, Printer, Trash2, type LucideIcon } from 'lucide-react';
import type { ReactNode, TdHTMLAttributes } from 'react';
import { Avatar } from '../Avatar';
import { Checkbox } from '../Checkbox';
import { IconButton } from '../IconButton';
import { ProgressBar } from '../ProgressBar';
import { Select, type SelectOption } from '../Select';
import { TextInput } from '../TextInput';
import { cx } from '../shared/cx';
import { useIsRtl } from '../shared/useIsRtl';
import type { TableCellType, TableCellVariantProps } from './TableCell.variants';
import './TableCell.css';
import { useReadOnly } from '../shared/readOnly';

export interface TableCellProps extends Omit<TdHTMLAttributes<HTMLTableCellElement>, 'title' | 'onChange' | 'align'> {
  /** Figma `type`. */
  type?: TableCellType;
  /** Figma `align`. */
  align?: TableCellVariantProps['align'];
  /** Figma `state=selected` (the row is selected); hover is CSS. */
  isSelected?: boolean;
  /** Figma `text` / `textAr` (text, progressDetail value, labeledText line). */
  text?: ReactNode;
  /** Figma `title` / `titleAr` (avatar, twoLine, entity); `hasTitle` = whether it is given (entity). */
  title?: string;
  /** Figma `subtitle` / `subtitleAr` (avatar, twoLine). */
  subtitle?: ReactNode;
  /** Exposed Badge (badge type; twoLine with Figma `hasBadge`). */
  badge?: ReactNode;
  /** Figma `hasSecondaryBadge`: second Badge, tone neutral. */
  secondaryBadge?: ReactNode;
  /** Figma `hasCaption` + `caption` / `captionAr` (badge, progressDetail; the overline label of labeledText). */
  caption?: ReactNode;
  /** Figma `captionTone` (badge cells). */
  captionTone?: TableCellVariantProps['captionTone'];
  /** Figma `hasLink`: exposed Link under the Badge. */
  link?: ReactNode;
  /** Figma `score` / `scoreAr`, `scoreMax` / `scoreMaxAr` (score, scoreLevel). Scores stay Latin. */
  score?: string;
  scoreMax?: string;
  /** Figma `level` / `levelAr` (scoreLevel). */
  level?: ReactNode;
  /** progress, progressDetail: 0–100. */
  progress?: number;
  /** Figma `icon` swap (icon type) + its accessible label. */
  icon?: LucideIcon;
  iconLabel?: string;
  /** Figma `tags` slot (entity): EntityTags. */
  tags?: ReactNode;
  /** checkbox: row selection; `checkboxLabel` names it. */
  checked?: boolean;
  checkboxLabel?: string;
  onCheckedChange?: (checked: boolean) => void;
  /** select / input: the value; `options` for select; Figma `suffix` / `hasSuffix` for input. `fieldLabel` names the field or the progress bar (usually the column name). */
  value?: string;
  options?: SelectOption[];
  suffix?: ReactNode;
  fieldLabel?: string;
  onValueChange?: (value: string) => void;
  /** actions: the buttons shown (view, delete, print order). Rows in a TableField have only `delete`. */
  actions?: ('view' | 'delete' | 'print')[];
  /** actions: names the delete button, e.g. "Remove {row name}" (TableField docs). Default "Delete". */
  deleteLabel?: string;
  /** actions (view · delete · print) and select (Figma `hasDeleteAction`). */
  onView?: () => void;
  onDelete?: () => void;
  onPrint?: () => void;
  /** menu: the ⋮ button. */
  onMenu?: () => void;
  /** link, button, trend: the exposed instance. */
  children?: ReactNode;
}

/** Handoff §5 Table: one body cell (td). Long select / input values truncate (25 Nov). */
export function TableCell(props: TableCellProps) {
  const { type = 'text', align = 'start', isSelected = false, text, title, subtitle, badge, secondaryBadge, caption, captionTone = 'secondary', link, score, scoreMax, level, progress = 0, icon: Icon, iconLabel, tags, checked = false, checkboxLabel, onCheckedChange, value, options = [], suffix, fieldLabel, onValueChange, actions = ['view', 'delete', 'print'], deleteLabel, onView, onDelete, onPrint, onMenu, children, className, ...rest } = props;
  const [ref, isRtl] = useIsRtl<HTMLTableCellElement>();
  const l = isRtl ? { view: 'عرض', del: 'حذف', print: 'طباعة', more: 'إجراءات أخرى' } : { view: 'View', del: 'Delete', print: 'Print', more: 'More actions' };
  const cap = caption && <span className={cx('nl-table-cell__caption', `nl-table-cell__caption--${captionTone}`)}>{caption}</span>;
  const inReadOnlyForm = useReadOnly();
  let content: ReactNode;
  switch (type) {
    case 'avatar':
    case 'twoLine':
      content = (
        <>
          {type === 'avatar' && title && <Avatar name={title} size="sm" aria-hidden="true" />}
          <span className="nl-table-cell__stack">
            <span className="nl-table-cell__title-row">
              <span className="nl-table-cell__title">{title}</span>
              {type === 'twoLine' && badge}
            </span>
            {subtitle && <span className="nl-table-cell__subtitle">{subtitle}</span>}
          </span>
        </>
      );
      break;
    case 'badge':
      content = (
        <span className="nl-table-cell__stack nl-table-cell__stack--badge">
          <span className="nl-table-cell__badges">{badge}{secondaryBadge}</span>
          {cap}
          {link}
        </span>
      );
      break;
    case 'actions':
      content = inReadOnlyForm ? null : (
        <span className="nl-table-cell__actions">
          {actions.includes('view') && <IconButton variant="brandSubtle" size="sm" icon={Eye} aria-label={l.view} onClick={onView} />}
          {actions.includes('delete') && <IconButton variant="errorSubtle" size="sm" icon={Trash2} aria-label={deleteLabel ?? l.del} onClick={onDelete} />}
          {actions.includes('print') && <IconButton variant="brandSubtle" size="sm" icon={Printer} aria-label={l.print} onClick={onPrint} />}
        </span>
      );
      break;
    case 'menu':
      content = inReadOnlyForm ? null : <IconButton variant="brandSubtle" size="sm" icon={EllipsisVertical} aria-label={l.more} aria-haspopup="menu" onClick={onMenu} />;
      break;
    case 'progress':
      content = <ProgressBar className="nl-table-cell__grow" size="sm" value={progress} aria-label={fieldLabel} />;
      break;
    case 'checkbox':
      content = <Checkbox hasLabel={false} aria-label={checkboxLabel} checked={checked} onChange={(e) => onCheckedChange?.(e.currentTarget.checked)} />;
      break;
    case 'score':
      content = (
        <span className="nl-table-cell__stack">
          <span className="nl-table-cell__score">{score}</span>
          {scoreMax && <span className="nl-table-cell__score-max">{scoreMax}</span>}
        </span>
      );
      break;
    case 'scoreLevel':
      content = (
        <span className="nl-table-cell__score-level">
          <span className="nl-table-cell__score-level-value">{score}</span>
          <span>{level}</span>
        </span>
      );
      break;
    case 'select':
      content = (
        <>
          <Select className="nl-table-cell__field" size="sm" hasLabel={false} aria-label={fieldLabel} value={value} options={options} onChange={(v) => onValueChange?.(String(v))} />
          {onDelete && <IconButton variant="errorSubtle" size="sm" icon={Trash2} aria-label={l.del} onClick={onDelete} />}
        </>
      );
      break;
    case 'input':
      content = (
        <>
          <TextInput className="nl-table-cell__input" size="sm" hasLabel={false} label={fieldLabel} aria-label={fieldLabel} value={value} onChange={(e) => onValueChange?.(e.currentTarget.value)} />
          {suffix && <span className="nl-table-cell__suffix">{suffix}</span>}
        </>
      );
      break;
    case 'icon':
      content = Icon && <Icon className="nl-table-cell__icon" role="img" aria-label={iconLabel} aria-hidden={iconLabel ? undefined : true} />;
      break;
    case 'entity':
      content = (
        <span className="nl-table-cell__stack nl-table-cell__stack--entity">
          {title && <span className="nl-table-cell__title">{title}</span>}
          <span className={cx('nl-table-cell__tags', !title && 'nl-table-cell__tags--stacked')}>{tags}</span>
        </span>
      );
      break;
    case 'progressDetail':
      content = (
        <span className="nl-table-cell__stack nl-table-cell__stack--detail">
          <span className="nl-table-cell__detail-value">{text}</span>
          <ProgressBar size="sm" value={progress} hasLabel={false} aria-label={fieldLabel} />
          {cap}
        </span>
      );
      break;
    case 'labeledText':
      content = (
        <span className="nl-table-cell__stack nl-table-cell__stack--labeled">
          {caption && <span className="nl-table-cell__overline">{caption}</span>}
          <span className="nl-table-cell__line">{text}</span>
        </span>
      );
      break;
    case 'link':
    case 'button':
    case 'trend':
      content = children;
      break;
    default:
      content = <span className="nl-table-cell__text">{text ?? children}</span>;
  }
  return (
    <td ref={ref} className={cx('nl-table-cell', `nl-table-cell--${type}`, `nl-table-cell--${align}`, isSelected && 'nl-table-cell--selected', className)} {...rest}>
      <div className="nl-table-cell__content">{content}</div>
    </td>
  );
}
