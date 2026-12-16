import { useLayoutEffect, useRef, useState } from 'react';
import { Tooltip, type TooltipProps } from '../Tooltip';
import { cx } from './cx';
import './ClampedLabel.css';

/**
 * A chart category label: at most 2 lines, then an ellipsis. Only a label that is really cut gets a tab stop and a
 * Tooltip with the full name (hover and keyboard focus). Labels that fit are hidden from screen readers: the chart's
 * data table already has them.
 */
export function ClampedLabel({ text, className, placement = 'top' }: { text: string; className?: string; placement?: TooltipProps['placement'] }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [isCut, setCut] = useState(false);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => setCut(el.scrollHeight > el.clientHeight + 1 || el.scrollWidth > el.clientWidth + 1);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    void document.fonts?.ready.then(measure);
    return () => ro.disconnect();
  }, [text, isCut]);
  const label = (
    <span ref={ref} className={cx('nl-clamped-label', className)} {...(isCut ? { tabIndex: 0, role: 'img', 'aria-label': text } : { 'aria-hidden': true })}>
      {text}
    </span>
  );
  return isCut ? <Tooltip content={text} placement={placement}>{label}</Tooltip> : label;
}
