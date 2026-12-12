import { X } from 'lucide-react';
import { useId, useRef, type ReactNode, type RefObject } from 'react';
import { IconButton } from '../IconButton';
import { cx } from '../shared/cx';
import { useDialog } from '../shared/useDialog';
import { useIsRtl } from '../shared/useIsRtl';
import type { ModalVariantProps } from './Modal.variants';
import '../shared/Overlay.css';
import './Modal.css';

export interface ModalProps {
  /** Shown or not. */
  open: boolean;
  /** Esc, ✕ and the backdrop call it. */
  onClose: () => void;
  /** Figma `title` / `titleAr`. */
  title?: ReactNode;
  /** Figma `hasOverline` + `overline`. */
  overline?: ReactNode;
  /** Figma `hasIcon`: the exposed EntityTag lg. */
  icon?: ReactNode;
  /** Figma `hasBadge`: the exposed Badge. */
  badge?: ReactNode;
  /** Figma `body` slot. */
  children?: ReactNode;
  /** Figma `hasSecondaryAction`: the Cancel button (ghost md). */
  secondaryAction?: ReactNode;
  /** The primary button. */
  primaryAction?: ReactNode;
  /** Figma `hasFooter`: pass `null` to drop the footer (split modal). */
  footer?: ReactNode | null;
  /** Figma `size`. */
  size?: ModalVariantProps['size'];
  /** Element to focus on open; default the first field. */
  initialFocus?: RefObject<HTMLElement | null>;
  /** Preview only: render in place, without the fixed backdrop. */
  inline?: boolean;
}

export function Modal({ open, onClose, title, overline, icon, badge, children, secondaryAction, primaryAction, footer, size = 'sm', initialFocus, inline = false }: ModalProps) {
  const ref = useRef<HTMLDivElement>(null);
  const titleId = useId();
  const [rtlRef, isRtl] = useIsRtl<HTMLSpanElement>();
  useDialog(open && !inline, ref, onClose, initialFocus);
  if (!open) return null;
  const hasFooter = footer !== null && (footer !== undefined || secondaryAction || primaryAction);
  const dialog = (
    <div ref={ref} role="dialog" aria-modal={inline ? undefined : true} aria-labelledby={titleId} tabIndex={-1} className={cx('nl-modal', `nl-modal--${size}`)}>
      <div className="nl-modal__header">
        <span ref={rtlRef} className="nl-modal__title-block">
          {icon}
          <span className="nl-modal__title-text">
            {overline != null && <span className="nl-modal__overline">{overline}</span>}
            <h2 id={titleId} className="nl-modal__title">
              {title}
            </h2>
          </span>
        </span>
        {badge}
        <IconButton variant="ghost" size="sm" icon={X} aria-label={isRtl ? 'إغلاق' : 'Close'} onClick={onClose} />
      </div>
      <div className="nl-modal__body">{children}</div>
      {hasFooter && (
        <div className="nl-modal__footer">
          {footer ?? (
            <>
              {secondaryAction}
              {primaryAction}
            </>
          )}
        </div>
      )}
    </div>
  );
  if (inline) return dialog;
  return (
    <div className="nl-overlay" onMouseDown={(e) => {
        // preventDefault keeps the browser from moving focus to the body, so focus can return to the trigger (keyboard test 12 Dec).
        if (e.target !== e.currentTarget) return;
        e.preventDefault();
        onClose();
      }}>
      {dialog}
    </div>
  );
}
