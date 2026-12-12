import { X } from 'lucide-react';
import { useId, useRef, type ReactNode, type RefObject } from 'react';
import { IconButton } from '../IconButton';
import { cx } from '../shared/cx';
import { useDialog } from '../shared/useDialog';
import { useIsRtl } from '../shared/useIsRtl';
import '../shared/Overlay.css';
import './Drawer.css';

export interface DrawerProps {
  open: boolean;
  /** Esc, ✕ and the backdrop call it. */
  onClose: () => void;
  /** Figma `title` / `titleAr`. */
  title?: ReactNode;
  /** Figma `body` slot. */
  children?: ReactNode;
  /** Footer buttons (neutral + primary md, both fill). */
  secondaryAction?: ReactNode;
  primaryAction?: ReactNode;
  initialFocus?: RefObject<HTMLElement | null>;
  /** Preview only: render in place, without the fixed backdrop. */
  inline?: boolean;
}

/** role="dialog", from the inline end (left in RTL). Same focus rules as Modal. */
export function Drawer({ open, onClose, title, children, secondaryAction, primaryAction, initialFocus, inline = false }: DrawerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const titleId = useId();
  const [rtlRef, isRtl] = useIsRtl<HTMLHeadingElement>();
  useDialog(open && !inline, ref, onClose, initialFocus);
  if (!open) return null;
  const panel = (
    <div ref={ref} role="dialog" aria-modal={inline ? undefined : true} aria-labelledby={titleId} tabIndex={-1} className={cx('nl-drawer', inline && 'nl-drawer--inline')}>
      <div className="nl-drawer__header">
        <h2 ref={rtlRef} id={titleId} className="nl-drawer__title">
          {title}
        </h2>
        <IconButton variant="ghost" size="sm" icon={X} aria-label={isRtl ? 'إغلاق' : 'Close'} onClick={onClose} />
      </div>
      <div className="nl-drawer__body">{children}</div>
      {(secondaryAction || primaryAction) && (
        <div className="nl-drawer__footer">
          {secondaryAction}
          {primaryAction}
        </div>
      )}
    </div>
  );
  if (inline) return panel;
  return (
    <div className="nl-overlay nl-overlay--drawer" onMouseDown={(e) => {
        // preventDefault keeps the browser from moving focus to the body, so focus can return to the trigger (keyboard test 12 Dec).
        if (e.target !== e.currentTarget) return;
        e.preventDefault();
        onClose();
      }}>
      {panel}
    </div>
  );
}
