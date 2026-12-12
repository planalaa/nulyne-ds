import { figmaName, type FigmaVariant, type InteractionState } from '../shared/variants.ts';

export const figmaSet = 'SortableItem';
export type SortableItemVariantProps = { variant: 'nav' | 'row' | 'item'; isSelected: boolean; isDragging: boolean };

const rows: [SortableItemVariantProps['variant'], string][] = [
  ['nav', 'default'], ['nav', 'hover'], ['nav', 'selected'], ['nav', 'dragging'],
  ['row', 'default'], ['row', 'hover'], ['row', 'dragging'],
  ['item', 'default'], ['item', 'hover'], ['item', 'selected'], ['item', 'dragging'],
];
/** All 11 Figma variants without dir (22 / 2). Row has no selected variant. */
export const figmaVariants: FigmaVariant<SortableItemVariantProps>[] = rows.map(([variant, state]) => ({
  name: figmaName({ variant, state }),
  props: { variant, isSelected: state === 'selected', isDragging: state === 'dragging' },
  state: state === 'hover' ? ('hover' as InteractionState) : undefined,
}));
