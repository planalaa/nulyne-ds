import { CircleAlert, LoaderCircle, X } from 'lucide-react';
import type { HTMLAttributes, ReactNode } from 'react';
import { cx } from '../shared/cx';
import { useIsRtl } from '../shared/useIsRtl';
import type { ToastVariantProps } from './Toast.variants';
import './Toast.css';

export interface ToastProps extends HTMLAttributes<HTMLDivElement> {
  /** Figma `message` / `messageAr`. */
  message?: ReactNode;
  /** Figma `tone` (§19.4: default → neutral). */
  tone?: ToastVariantProps['tone'];
  /** Figma `hasAction`. */
  hasAction?: boolean;
  /** Figma `action` / `actionAr`; handoff `action={{ label, onClick }}`. One action at most. */
  action?: { label: ReactNode; onClick?: () => void };
  /** Figma `hasDismiss`. */
  hasDismiss?: boolean;
  /** Handoff: called by the dismiss button. */
  onDismiss?: () => void;
}

/**
 * One toast. Placement (bottom-start), stacking, auto-dismiss (~5 s, paused on hover / focus) belong to the
 * toast region in product code (handoff). role="status"; error role="alert".
 */
export function Toast({ message, tone = 'neutral', hasAction = false, action, hasDismiss = false, onDismiss, className, ...rest }: ToastProps) {
  const [ref, isRtl] = useIsRtl<HTMLDivElement>();
  return (
    <div ref={ref} role={tone === 'error' ? 'alert' : 'status'} className={cx('nl-toast', `nl-toast--${tone}`, className)} {...rest}>
      {tone === 'progress' && <LoaderCircle className="nl-toast__icon nl-toast__spinner" aria-hidden="true" />}
      {tone === 'error' && <CircleAlert className="nl-toast__icon" aria-hidden="true" />}
      <span className="nl-toast__message">{message}</span>
      {hasAction && action && (
        <button type="button" className="nl-toast__action" onClick={action.onClick}>
          {action.label}
        </button>
      )}
      {hasDismiss && (
        // Arabic "إغلاق" is our translation.
        <button type="button" className="nl-toast__dismiss" aria-label={isRtl ? 'إغلاق' : 'Dismiss'} onClick={onDismiss}>
          <X className="nl-toast__icon" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
