import { cross, figmaName, type FigmaVariant, type InteractionState } from '../shared/variants.ts';

export const figmaSet = 'TextInput';

export const types = ['default', 'iconInside', 'phone'] as const;
export const sizes = ['md', 'sm', 'lg'] as const;
export const states = ['default', 'focus', 'filled', 'error', 'disabled', 'readOnly'] as const;

/** `isFilled` and `hasError` are preview inputs: filled = has a value, error = an error message. */
export type TextInputVariantProps = { type: (typeof types)[number]; size: (typeof sizes)[number]; isFilled: boolean; hasError: boolean; disabled: boolean; readOnly: boolean };

/** All 54 Figma variants without dir (108 / 2). */
export const figmaVariants: FigmaVariant<TextInputVariantProps>[] = cross({ type: types, size: sizes, state: states }).map((v) => ({
  name: figmaName(v),
  props: {
    type: v.type,
    size: v.size,
    isFilled: v.state === 'filled' || v.state === 'readOnly',
    hasError: v.state === 'error',
    disabled: v.state === 'disabled',
    readOnly: v.state === 'readOnly',
  },
  state: v.state === 'focus' ? ('focus' as InteractionState) : undefined,
}));
