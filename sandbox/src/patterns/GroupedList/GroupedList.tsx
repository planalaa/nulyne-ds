import type { HTMLAttributes, ReactNode } from 'react';
import { cx } from '../../components/shared/cx';
import './GroupedList.css';

export interface GroupedListProps extends HTMLAttributes<HTMLUListElement> {
  /** Figma `groups` slot: GroupedListGroups (li); a divider sits between them. */
  children: ReactNode;
}

/** Handoff §7 GroupedList (26 Nov): collapsible groups of questions. */
export function GroupedList({ children, className, ...rest }: GroupedListProps) {
  return <ul className={cx('nl-grouped-list', className)} {...rest}>{children}</ul>;
}
