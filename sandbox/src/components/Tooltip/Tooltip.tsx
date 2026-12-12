import { cloneElement, isValidElement, useEffect, useId, useRef, useState, type ReactElement, type ReactNode } from 'react';
import { cx } from '../shared/cx';
import type { TooltipVariantProps } from './Tooltip.variants';
import './Tooltip.css';

export interface TooltipProps {
  /** Figma `hasText` + `text` / `textAr`. Text only (handoff). */
  content?: ReactNode;
  /** Figma `hasTitle` + `title` / `titleAr`. */
  title?: ReactNode;
  /** Figma `hasList` + list slots: TooltipListItems. */
  list?: ReactNode;
  /** Figma `placement`; start / end follow dir. */
  placement?: TooltipVariantProps['placement'];
  /** The focusable trigger; it gets aria-describedby. */
  children: ReactElement<Record<string, unknown>>;
  /** Preview only: always shown. */
  open?: boolean;
}

/**
 * role="tooltip". Opens on hover after ~300 ms (--sandbox-tooltip-delay) and at once on keyboard focus; closes on
 * mouse leave, blur and Esc (handoff 29 Nov). No flip yet: product code adds collision handling.
 */
export function Tooltip({ content, title, list, placement = 'top', children, open: forced }: TooltipProps) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  const wrap = useRef<HTMLSpanElement>(null);
  const shown = forced ?? open;

  useEffect(() => {
    if (!shown || forced) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [shown, forced]);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const delay = () => parseFloat(getComputedStyle(wrap.current ?? document.documentElement).getPropertyValue('--sandbox-tooltip-delay')) || 300;
  const show = () => {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setOpen(true), delay());
  };
  const hide = () => {
    window.clearTimeout(timer.current);
    setOpen(false);
  };
  const trigger = isValidElement(children)
    ? cloneElement(children, {
        'aria-describedby': [children.props['aria-describedby'], id].filter(Boolean).join(' '),
        onFocus: () => setOpen(true),
        onBlur: hide,
      })
    : children;
  return (
    <span ref={wrap} className="nl-tooltip-anchor" onMouseEnter={show} onMouseLeave={hide}>
      {trigger}
      <span id={id} role="tooltip" hidden={!shown} className={cx('nl-tooltip', `nl-tooltip--${placement}`)}>
        {title != null && <span className="nl-tooltip__title">{title}</span>}
        {content != null && <span className="nl-tooltip__text">{content}</span>}
        {list != null && <ul className="nl-tooltip__list">{list}</ul>}
      </span>
    </span>
  );
}
