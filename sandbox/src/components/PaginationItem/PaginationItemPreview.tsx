import type { PreviewState } from '../shared/variants';
import { PaginationItem } from './PaginationItem';
import type { PaginationItemVariantProps } from './PaginationItem.variants';

/** Preview only: shows one item in a position by placing it among neighbours, as Pagination will (batch 8). */
export function PaginationItemPreview({ position, isSelected, disabled, label, neighbour, state }: PaginationItemVariantProps & { label: string; neighbour: string; state?: PreviewState }) {
  const item = (
    <PaginationItem key="item" isSelected={isSelected} disabled={disabled} data-nl-state={state}>
      {label}
    </PaginationItem>
  );
  const other = (key: string) => <PaginationItem key={key}>{neighbour}</PaginationItem>;
  const items = { start: [item, other('b')], middle: [other('a'), item, other('b')], end: [other('a'), item] }[position];
  return <div style={{ display: 'inline-flex' }}>{items}</div>;
}
