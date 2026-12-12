import { ChevronDown, ChevronRight, ChevronUp } from 'lucide-react';
import { useId, useState, type HTMLAttributes, type ReactNode } from 'react';
import { Badge } from '../Badge';
import { cx } from '../shared/cx';
import type { DisclosureVariantProps } from './Disclosure.variants';
import './Disclosure.css';

export interface DisclosureProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /** Figma `title` / `titleAr`. */
  title?: ReactNode;
  /** Figma `content` slot. */
  children?: ReactNode;
  /** Figma `tone`. */
  tone?: DisclosureVariantProps['tone'];
  /** Figma `isExpanded` (controlled). */
  isExpanded?: boolean;
  /** Uncontrolled start state. */
  defaultExpanded?: boolean;
  /** Called when the header toggles. */
  onExpandedChange?: (expanded: boolean) => void;
  /** Figma `hasCount` (section). */
  hasCount?: boolean;
  /** The count shown in the Badge. */
  count?: ReactNode;
  /** Figma `hasAction` (section). */
  hasAction?: boolean;
  /** The exposed Button (handoff: secondary Edit md). */
  action?: ReactNode;
}

/** Header = <button aria-expanded aria-controls>; the section action sits outside it. */
export function Disclosure({ title, children, tone = 'accent', isExpanded, defaultExpanded = false, onExpandedChange, hasCount = false, count, hasAction = false, action, className, ...rest }: DisclosureProps) {
  const [inner, setInner] = useState(defaultExpanded);
  const open = isExpanded ?? inner;
  const panelId = useId();
  const toggle = () => {
    setInner(!open);
    onExpandedChange?.(!open);
  };
  const section = tone === 'section';
  const Chevron = section ? (open ? ChevronDown : ChevronRight) : open ? ChevronUp : ChevronDown;
  return (
    <div className={cx('nl-disclosure', `nl-disclosure--${tone}`, open && 'nl-disclosure--expanded', className)} {...rest}>
      <div className="nl-disclosure__header">
        <button type="button" className="nl-disclosure__toggle" aria-expanded={open} aria-controls={panelId} onClick={toggle}>
          {section && <Chevron className="nl-disclosure__chevron" aria-hidden="true" />}
          <span className="nl-disclosure__title">{title}</span>
          {section && hasCount && <Badge>{count}</Badge>}
          {!section && <Chevron className="nl-disclosure__chevron" aria-hidden="true" />}
        </button>
        {section && hasAction && <span className="nl-disclosure__action">{action}</span>}
      </div>
      <div id={panelId} className="nl-disclosure__content" hidden={!open}>
        {children}
      </div>
    </div>
  );
}
