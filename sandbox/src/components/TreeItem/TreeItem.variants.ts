import { cross, figmaName, type FigmaVariant, type InteractionState } from '../shared/variants.ts';

export const figmaSet = 'TreeItem';
export const states = ['default', 'hover', 'selected', 'focus'] as const;
export type TreeItemVariantProps = { variant: 'outline' | 'builder'; level: 1 | 2 | 3 | 4; isExpanded: boolean; isSelected: boolean };

/** All 64 Figma variants without dir (128 / 2): variant × level × isExpanded × state. */
export const figmaVariants: FigmaVariant<TreeItemVariantProps>[] = cross({ variant: ['outline', 'builder'] as const, level: [1, 2, 3, 4] as const, isExpanded: [false, true], state: states }).map((v) => ({
  name: figmaName({ variant: v.variant, level: String(v.level), isExpanded: String(v.isExpanded), state: v.state }),
  props: { variant: v.variant, level: v.level, isExpanded: v.isExpanded, isSelected: v.state === 'selected' },
  state: v.state === 'hover' || v.state === 'focus' ? (v.state as InteractionState) : undefined,
}));
