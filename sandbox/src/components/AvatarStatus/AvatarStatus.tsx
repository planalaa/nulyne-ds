import type { HTMLAttributes } from 'react';
import { cx } from '../shared/cx';
import { useIsRtl } from '../shared/useIsRtl';
import type { AvatarStatusVariantProps } from './AvatarStatus.variants';
import './AvatarStatus.css';

export interface AvatarStatusProps extends HTMLAttributes<HTMLSpanElement> {
  /** Figma `status`. */
  status?: AvatarStatusVariantProps['status'];
}

/** Status dot. Avatar (batch 5) sizes it with avatar.statusSize.*; alone it is the sm size (10). */
export function AvatarStatus({ status = 'online', className, ...rest }: AvatarStatusProps) {
  const [ref, isRtl] = useIsRtl<HTMLSpanElement>();
  const label = { online: ['Online', 'متصل'], offline: ['Offline', 'غير متصل'] }[status][isRtl ? 1 : 0];
  return <span ref={ref} role="img" aria-label={label} className={cx('nl-avatar-status', `nl-avatar-status--${status}`, className)} {...rest} />;
}
