import { cross, figmaName, type FigmaVariant, type InteractionState } from '../shared/variants.ts';

export const figmaSet = 'Button';

export const variants = ['primary', 'secondary', 'outline', 'neutral', 'ghost', 'link', 'brand', 'brandSubtle', 'successSubtle', 'warningSubtle', 'errorSubtle', 'error', 'errorOutline'] as const;
export const sizes = ['md', 'sm', 'lg'] as const;
export const states = ['default', 'hover', 'focus', 'pressed', 'disabled'] as const;

export type ButtonVariantProps = { variant: (typeof variants)[number]; size: (typeof sizes)[number]; isDisabled: boolean };

/** All 195 Figma variants without dir (390 / 2). */
export const figmaVariants: FigmaVariant<ButtonVariantProps>[] = cross({ variant: variants, size: sizes, state: states }).map((v) => ({
  name: figmaName(v),
  props: { variant: v.variant, size: v.size, isDisabled: v.state === 'disabled' },
  state: ['hover', 'focus', 'pressed'].includes(v.state) ? (v.state as InteractionState) : undefined,
}));
