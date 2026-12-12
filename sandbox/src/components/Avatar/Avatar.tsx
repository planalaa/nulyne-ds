import { User } from 'lucide-react';
import type { HTMLAttributes } from 'react';
import { useState } from 'react';
import { AvatarStatus } from '../AvatarStatus';
import { cx } from '../shared/cx';
import { useIsRtl } from '../shared/useIsRtl';
import type { AvatarVariantProps } from './Avatar.variants';
import './Avatar.css';

export interface AvatarProps extends HTMLAttributes<HTMLSpanElement> {
  /** Handoff: always pass the person's name (alt text / aria-label). */
  name: string;
  /** Figma `initials` / `initialsAr`; defaults to the first letters of `name`. */
  initials?: string;
  /** Figma `type`. */
  type?: AvatarVariantProps['type'];
  /** Figma `variant` (initials and icon). */
  variant?: AvatarVariantProps['variant'];
  /** Figma `size`. */
  size?: AvatarVariantProps['size'];
  /** Handoff: image URL for `type="image"`; the placeholder shows until it loads or if it fails. */
  src?: string;
  /** Figma `hasStatus`; handoff `status`. */
  status?: 'online' | 'offline';
}

const initialsOf = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();

export function Avatar({ name, initials, type = 'initials', variant = 'subtle', size = 'md', src, status, className, ...rest }: AvatarProps) {
  const [failed, setFailed] = useState(false);
  const [ref, isRtl] = useIsRtl<HTMLSpanElement>();
  const showImage = type === 'image' && src && !failed;
  // role="img" hides the children, so the status goes into the name ("متصل" / "غير متصل" are our translation).
  const statusText = status && (isRtl ? { online: 'متصل', offline: 'غير متصل' } : { online: 'Online', offline: 'Offline' })[status];
  return (
    <span ref={ref} role="img" aria-label={statusText ? `${name}, ${statusText}` : name} className={cx('nl-avatar', `nl-avatar--${type}`, `nl-avatar--${variant}`, `nl-avatar--${size}`, className)} {...rest}>
      <span className="nl-avatar__shape" aria-hidden="true">
        {type === 'initials' && <span className="nl-avatar__initials">{initials ?? initialsOf(name)}</span>}
        {type === 'icon' && <User className="nl-avatar__icon" />}
        {type === 'image' && (showImage ? <img className="nl-avatar__image" src={src} alt="" onError={() => setFailed(true)} /> : <User className="nl-avatar__icon" />)}
      </span>
      {status && <AvatarStatus status={status} className="nl-avatar__status" />}
    </span>
  );
}
