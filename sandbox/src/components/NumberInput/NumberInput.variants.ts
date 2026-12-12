import { cross, figmaName, type FigmaVariant, type InteractionState } from '../shared/variants.ts';

export const figmaSet = 'NumberInput';

export const sizes = ['sm', 'md', 'lg'] as const;
export const states = ['default', 'focus', 'disabled', 'readOnly'] as const;

export type NumberInputVariantProps = { size: (typeof sizes)[number]; disabled: boolean; readOnly: boolean };

/** All 12 Figma variants without dir (24 / 2). */
export const figmaVariants: FigmaVariant<NumberInputVariantProps>[] = cross({ size: sizes, state: states }).map((v) => ({
  name: figmaName(v),
  props: { size: v.size, disabled: v.state === 'disabled', readOnly: v.state === 'readOnly' },
  state: v.state === 'focus' ? ('focus' as InteractionState) : undefined,
}));
