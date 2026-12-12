import { cross, figmaName, type FigmaVariant, type InteractionState } from '../shared/variants.ts';

export const figmaSet = 'ColorSwatch';
export const levels = [1, 2, 3, 4, 5] as const;
export const states = ['default', 'focus'] as const;
export type ColorSwatchVariantProps = { level: (typeof levels)[number] };

/** All 10 Figma variants without dir (20 / 2). */
export const figmaVariants: FigmaVariant<ColorSwatchVariantProps>[] = cross({ level: levels, state: states }).map((v) => ({
  name: figmaName(v),
  props: { level: v.level },
  state: v.state === 'focus' ? ('focus' as InteractionState) : undefined,
}));
