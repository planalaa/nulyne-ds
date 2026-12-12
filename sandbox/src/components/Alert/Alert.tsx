import { CircleAlert, CircleCheck, Info, TriangleAlert, X } from 'lucide-react';
import type { HTMLAttributes, ReactNode } from 'react';
import { cx } from '../shared/cx';
import { useIsRtl } from '../shared/useIsRtl';
import type { AlertVariantProps } from './Alert.variants';
import './Alert.css';

const ICON = { info: Info, success: CircleCheck, warning: TriangleAlert, error: CircleAlert } as const;

export interface AlertProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /** Figma `hasTitle` + `title` / `titleAr`. */
  title?: ReactNode;
  /** Figma `description` / `descriptionAr`. */
  description?: ReactNode;
  /** Figma `hasAction`: Button sm (info secondary, success successSubtle, warning warningSubtle, error errorSubtle). */
  action?: ReactNode;
  /** Figma `isDismissible`. */
  isDismissible?: boolean;
  onDismiss?: () => void;
  /** Figma `tone`. */
  tone?: AlertVariantProps['tone'];
}

/** Inline, in the page flow. role="status" for info / success, role="alert" for warning / error (handoff). */
export function Alert({ title, description, action, isDismissible = false, onDismiss, tone = 'info', className, ...rest }: AlertProps) {
  const [ref, isRtl] = useIsRtl<HTMLDivElement>();
  const Icon = ICON[tone];
  return (
    <div ref={ref} role={tone === 'warning' || tone === 'error' ? 'alert' : 'status'} className={cx('nl-alert', `nl-alert--${tone}`, className)} {...rest}>
      <Icon className="nl-alert__icon" aria-hidden="true" />
      <div className="nl-alert__content">
        {title != null && <p className="nl-alert__title">{title}</p>}
        <p className="nl-alert__description">{description}</p>
      </div>
      {action}
      {isDismissible && (
        // Arabic "إغلاق" is our translation.
        <button type="button" className="nl-alert__dismiss" aria-label={isRtl ? 'إغلاق' : 'Dismiss'} onClick={onDismiss}>
          <X aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
