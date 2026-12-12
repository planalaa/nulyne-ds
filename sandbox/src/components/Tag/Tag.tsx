import { X } from 'lucide-react';
import type { HTMLAttributes, ReactNode } from 'react';
import { cx } from '../shared/cx';
import { useIsRtl } from '../shared/useIsRtl';
import './Tag.css';

export interface TagProps extends HTMLAttributes<HTMLSpanElement> {
  /** Figma `label` / `labelAr`. */
  children?: ReactNode;
  /** Figma `isRemovable`: the 16 remove button. */
  isRemovable?: boolean;
  /** Figma `state=disabled`. */
  disabled?: boolean;
  /** Handoff §5 Tag: called by the remove button. */
  onRemove?: () => void;
  /** Accessible name of the remove button; default "Remove {label}" (Arabic: "إزالة {label}", our translation). */
  removeLabel?: string;
}

export function Tag({ children, isRemovable = true, disabled = false, onRemove, removeLabel, className, ...rest }: TagProps) {
  const [ref, isRtl] = useIsRtl<HTMLSpanElement>();
  const text = typeof children === 'string' ? children : '';
  return (
    <span ref={ref} className={cx('nl-tag', disabled && 'nl-tag--disabled', className)} {...rest}>
      <span className="nl-tag__label">{children}</span>
      {isRemovable && (
        <button type="button" className="nl-tag__remove" disabled={disabled} aria-label={removeLabel ?? `${isRtl ? 'إزالة' : 'Remove'} ${text}`.trim()} onClick={onRemove}>
          <X className="nl-tag__icon" aria-hidden="true" />
        </button>
      )}
    </span>
  );
}
