import type { HTMLAttributes, KeyboardEvent, ReactNode } from 'react';
import { Children, isValidElement } from 'react';
import { ButtonGroupContext } from '../ButtonGroupItem/ButtonGroupItem';
import type { ButtonGroupItemVariantProps } from '../ButtonGroupItem/ButtonGroupItem.variants';
import { cx } from '../shared/cx';
import './ButtonGroup.css';

export interface ButtonGroupProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> {
  /** Handoff: the selected item. With a value the group is a single choice (role="radiogroup"); without, a group of actions. */
  value?: string;
  /** Handoff: called with the new value. */
  onChange?: (value: string) => void;
  /** Handoff: size of every item (Button heights). */
  size?: ButtonGroupItemVariantProps['size'];
  children?: ReactNode;
}

export function ButtonGroup({ value, onChange, size, children, className, onKeyDown, ...rest }: ButtonGroupProps) {
  const isChoice = value !== undefined;
  const values = Children.toArray(children)
    .filter(isValidElement)
    .map((c) => (c.props as { value?: string }).value)
    .filter((v): v is string => v !== undefined);
  const hasSelection = isChoice && values.includes(value);
  /** Arrow keys move the choice; logical order, so RTL reverses left / right. */
  const handleKey = (e: KeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(e);
    if (!isChoice || !values.length) return;
    const rtl = getComputedStyle(e.currentTarget).direction === 'rtl';
    const next = { ArrowRight: rtl ? -1 : 1, ArrowLeft: rtl ? 1 : -1, ArrowDown: 1, ArrowUp: -1 }[e.key];
    if (!next) return;
    e.preventDefault();
    const i = Math.max(0, values.indexOf(value));
    const v = values[(i + next + values.length) % values.length];
    onChange?.(v);
    const buttons = e.currentTarget.querySelectorAll<HTMLButtonElement>('[role="radio"]');
    buttons[values.indexOf(v)]?.focus();
  };
  return (
    <ButtonGroupContext.Provider value={{ value, onChange, size, hasSelection }}>
      <div role={isChoice ? 'radiogroup' : 'group'} className={cx('nl-button-group', className)} onKeyDown={handleKey} {...rest}>
        {children}
      </div>
    </ButtonGroupContext.Provider>
  );
}
