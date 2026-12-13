import { Pencil, Trash2 } from 'lucide-react';
import type { LiHTMLAttributes, ReactNode } from 'react';
import { IconButton } from '../../components/IconButton';
import { cx } from '../../components/shared/cx';
import { useIsRtl } from '../../components/shared/useIsRtl';
import './QuestionItem.css';

export interface QuestionItemProps extends LiHTMLAttributes<HTMLLIElement> {
  /** Figma `number`, e.g. "Q1" (a code: Latin). */
  number: string;
  /** Figma `text` / `textAr`. */
  text: ReactNode;
  /** Figma `hasBadge`: exposed Badge, e.g. "System generated". */
  badge?: ReactNode;
  /** Figma `hasEditAction` / `hasDeleteAction`. */
  onEdit?: () => void;
  onDelete?: () => void;
}

/** One question in a GroupedListGroup (li). Action names include the question number. */
export function QuestionItem({ number, text, badge, onEdit, onDelete, className, ...rest }: QuestionItemProps) {
  const [ref, isRtl] = useIsRtl<HTMLLIElement>();
  return (
    <li ref={ref} className={cx('nl-question-item', className)} {...rest}>
      <div className="nl-question-item__header">
        <div className="nl-question-item__lead">
          <span className="nl-question-item__number" dir="ltr">{number}</span>
          {badge}
        </div>
        {(onEdit || onDelete) && (
          <div className="nl-question-item__actions">
            {onEdit && <IconButton variant="ghost" size="sm" icon={Pencil} aria-label={isRtl ? `تعديل ${number}` : `Edit ${number}`} onClick={onEdit} />}
            {onDelete && <IconButton variant="ghost" size="sm" icon={Trash2} aria-label={isRtl ? `حذف ${number}` : `Delete ${number}`} onClick={onDelete} />}
          </div>
        )}
      </div>
      <p className="nl-question-item__text">{text}</p>
    </li>
  );
}
