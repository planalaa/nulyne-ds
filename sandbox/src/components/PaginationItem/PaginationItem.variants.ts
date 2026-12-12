import { cross, figmaName, type FigmaVariant, type InteractionState } from '../shared/variants.ts';

export const figmaSet = 'PaginationItem';
export const positions = ['start', 'middle', 'end'] as const;
export const states = ['default', 'hover', 'selected', 'focus', 'disabled'] as const;
/** position comes from :first-child / :last-child in Pagination; the preview places the item among neighbours. */
export type PaginationItemVariantProps = { position: (typeof positions)[number]; isSelected: boolean; disabled: boolean };

/** All 15 Figma variants without dir (30 / 2). */
export const figmaVariants: FigmaVariant<PaginationItemVariantProps>[] = cross({ position: positions, state: states }).map((v) => ({
  name: figmaName(v),
  props: { position: v.position, isSelected: v.state === 'selected', disabled: v.state === 'disabled' },
  state: v.state === 'hover' || v.state === 'focus' ? (v.state as InteractionState) : undefined,
}));
