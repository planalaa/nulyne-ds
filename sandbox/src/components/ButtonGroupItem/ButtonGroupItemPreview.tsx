import { ButtonGroupContext, ButtonGroupItem } from './ButtonGroupItem';
import type { ButtonGroupItemVariantProps } from './ButtonGroupItem.variants';
import type { InteractionState } from '../shared/variants';

/**
 * Preview only: shows one item in a position (start, middle, end, only) by placing it in a small
 * group with neighbours, as ButtonGroup will (batch 5). The item under test is labelled; neighbours are plain.
 */
export function ButtonGroupItemPreview({ position, isSelected, size, label, neighbour, state }: ButtonGroupItemVariantProps & { label: string; neighbour: string; state?: InteractionState }) {
  const item = (
    <ButtonGroupItem key="item" value="item" data-nl-state={state}>
      {label}
    </ButtonGroupItem>
  );
  const other = (key: string) => (
    <ButtonGroupItem key={key} value={key}>
      {neighbour}
    </ButtonGroupItem>
  );
  const items = { start: [item, other('b')], middle: [other('a'), item, other('b')], end: [other('a'), item], only: [item] }[position];
  return (
    <ButtonGroupContext.Provider value={{ value: isSelected ? 'item' : 'none', size }}>
      <div role="radiogroup" aria-label="Preview" style={{ display: 'inline-flex' }}>
        {items}
      </div>
    </ButtonGroupContext.Provider>
  );
}
