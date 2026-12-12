import type { HTMLAttributes, KeyboardEvent, ReactNode } from 'react';
import { TabsContext } from '../Tab';
import type { TabVariantProps } from '../Tab/Tab.variants';
import { cx } from '../shared/cx';
import './Tabs.css';

export interface TabsProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> {
  /** Handoff: the selected Tab's value. */
  value: string;
  onChange?: (value: string) => void;
  /** Figma `variant`. */
  variant?: TabVariantProps['variant'];
  /** Figma `count`: the Tabs you pass. */
  children?: ReactNode;
}

/** role="tablist" with roving tabindex: ← → move and select (reversed in RTL), Home / End (handoff §5). */
export function Tabs({ value, onChange, variant = 'segmented', children, className, onKeyDown, ...rest }: TabsProps) {
  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(e);
    const tabs = [...e.currentTarget.querySelectorAll<HTMLButtonElement>('[role="tab"]:not(:disabled)')];
    const i = tabs.indexOf(document.activeElement as HTMLButtonElement);
    if (i < 0) return;
    const rtl = getComputedStyle(e.currentTarget).direction === 'rtl';
    const step = { ArrowRight: rtl ? -1 : 1, ArrowLeft: rtl ? 1 : -1 }[e.key];
    const next = step ? (i + step + tabs.length) % tabs.length : e.key === 'Home' ? 0 : e.key === 'End' ? tabs.length - 1 : -1;
    if (next < 0) return;
    e.preventDefault();
    tabs[next].focus();
    tabs[next].click();
  };
  return (
    <TabsContext.Provider value={{ value, onChange, variant }}>
      <div role="tablist" className={cx('nl-tabs', `nl-tabs--${variant}`, className)} onKeyDown={onKey} {...rest}>
        {children}
      </div>
    </TabsContext.Provider>
  );
}
