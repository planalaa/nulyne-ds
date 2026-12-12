import { figmaName, type FigmaVariant, type InteractionState } from '../shared/variants.ts';

export const figmaSet = 'Tag';
export const states = ['default', 'hover', 'focus', 'disabled'] as const;
export type TagVariantProps = { disabled: boolean };

/** All 4 Figma variants without dir (8 / 2). hover and focus are on the remove button. */
export const figmaVariants: FigmaVariant<TagVariantProps>[] = states.map((state) => ({
  name: figmaName({ state }),
  props: { disabled: state === 'disabled' },
  state: state === 'hover' || state === 'focus' ? (state as InteractionState) : undefined,
}));
