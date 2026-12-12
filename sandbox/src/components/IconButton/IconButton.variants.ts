import { cross, figmaName, type FigmaVariant, type InteractionState } from '../shared/variants.ts';

export const figmaSet = 'IconButton';

export const variants = ['primary', 'secondary', 'outline', 'neutral', 'ghost', 'link', 'brand', 'brandSubtle', 'errorSubtle'] as const;
export const sizes = ['md', 'sm', 'lg'] as const;
export const states = ['default', 'hover', 'focus', 'pressed', 'disabled'] as const;

export type IconButtonVariantProps = { variant: (typeof variants)[number]; size: (typeof sizes)[number]; isDisabled: boolean };

/** All 135 Figma variants (IconButton has no dir variant). */
export const figmaVariants: FigmaVariant<IconButtonVariantProps>[] = cross({ variant: variants, size: sizes, state: states }).map((v) => ({
  name: figmaName(v),
  props: { variant: v.variant, size: v.size, isDisabled: v.state === 'disabled' },
  state: ['hover', 'focus', 'pressed'].includes(v.state) ? (v.state as InteractionState) : undefined,
}));
