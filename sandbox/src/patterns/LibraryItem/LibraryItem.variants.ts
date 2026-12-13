import { cross, figmaName, type FigmaVariant } from '../../components/shared/variants.ts';

export const figmaSet = 'LibraryItem';
export type LibraryItemVariantProps = { layout: 'default' | 'compact'; isSelected: boolean };
/** The 8 Figma variants without dir (16 / 2): layout × state; hover and focus are CSS states, selected is checked. */
export const figmaVariants: FigmaVariant<LibraryItemVariantProps>[] = cross({ layout: ['default', 'compact'] as const, state: ['default', 'hover', 'selected', 'focus'] as const }).map((v) => ({
  name: figmaName(v),
  props: { layout: v.layout, isSelected: v.state === 'selected' },
  state: v.state === 'hover' || v.state === 'focus' ? v.state : undefined,
}));
