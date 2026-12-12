import { figmaName, type FigmaVariant, type InteractionState } from '../shared/variants.ts';

export const figmaSet = 'Textarea';

export const states = ['default', 'focus', 'filled', 'error', 'disabled'] as const;

export type TextareaVariantProps = { isFilled: boolean; hasError: boolean; disabled: boolean };

/** All 5 Figma variants without dir (10 / 2). */
export const figmaVariants: FigmaVariant<TextareaVariantProps>[] = states.map((state) => ({
  name: figmaName({ state }),
  props: { isFilled: state === 'filled', hasError: state === 'error', disabled: state === 'disabled' },
  state: state === 'focus' ? ('focus' as InteractionState) : undefined,
}));
