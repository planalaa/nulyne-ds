import { cross, figmaName, type FigmaVariant, type InteractionState } from '../shared/variants.ts';

export const figmaSet = 'Link';

export const variants = ['neutral', 'default'] as const;
export const states = ['default', 'hover', 'focus'] as const;

export type LinkVariantProps = { variant: (typeof variants)[number] };

/** All 6 Figma variants without dir (12 / 2). */
export const figmaVariants: FigmaVariant<LinkVariantProps>[] = cross({ variant: variants, state: states }).map((v) => ({
  name: figmaName(v),
  props: { variant: v.variant },
  state: v.state === 'default' ? undefined : (v.state as InteractionState),
}));
