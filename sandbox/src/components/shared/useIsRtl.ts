import { useEffect, useRef, useState } from 'react';

/**
 * True when the element is laid out right to left. For built-in text (labels, fixed copy) that a
 * component writes itself; content text comes in through props. useEffect runs after the page has
 * set its dir (layout effects higher up run first), and re-checks on every render.
 */
export function useIsRtl<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [isRtl, setIsRtl] = useState(false);
  useEffect(() => {
    if (ref.current) setIsRtl(getComputedStyle(ref.current).direction === 'rtl');
  });
  return [ref, isRtl] as const;
}
