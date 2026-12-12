import { figmaName, type FigmaVariant, type InteractionState } from '../shared/variants.ts';

export const figmaSet = 'RatingOption';
export const states = ['default', 'hover', 'selected', 'focus'] as const;
/** isSelected is not an option prop: the preview gives it through RatingScale's context. */
export type RatingOptionVariantProps = { isSelected: boolean };

/** All 4 Figma variants without dir (8 / 2). */
export const figmaVariants: FigmaVariant<RatingOptionVariantProps>[] = states.map((state) => ({
  name: figmaName({ state }),
  props: { isSelected: state === 'selected' },
  state: state === 'hover' || state === 'focus' ? (state as InteractionState) : undefined,
}));
