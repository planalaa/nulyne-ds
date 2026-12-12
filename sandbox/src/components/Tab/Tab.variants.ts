import { cross, figmaName, type FigmaVariant, type InteractionState } from '../shared/variants.ts';

export const figmaSet = 'Tab';
export const variants = ['segmented', 'underline'] as const;
export const states = ['default', 'selected', 'focus'] as const;
/** isSelected is not a Tab prop: the preview gives it through Tabs' context. */
export type TabVariantProps = { variant: (typeof variants)[number]; isSelected: boolean };

/** All 6 Figma variants without dir (12 / 2). Figma's focus variant shows the selected tab focused. */
export const figmaVariants: FigmaVariant<TabVariantProps>[] = cross({ variant: variants, state: states }).map((v) => ({
  name: figmaName(v),
  props: { variant: v.variant, isSelected: v.state !== 'default' },
  state: v.state === 'focus' ? ('focus' as InteractionState) : undefined,
}));
