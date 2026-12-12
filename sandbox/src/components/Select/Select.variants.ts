import { cross, figmaName, type FigmaVariant, type InteractionState } from '../shared/variants.ts';

export const figmaSet = 'Select';
export const types = ['default', 'multi'] as const;
export const sizes = ['md', 'sm', 'lg'] as const;
export const states = ['default', 'focus', 'filled', 'error', 'disabled'] as const;
export type SelectVariantProps = { type: (typeof types)[number]; size: (typeof sizes)[number]; isFilled: boolean; hasError: boolean; disabled: boolean };

/** All 30 Figma variants without dir (60 / 2). focus = open; the preview forces the focus look. */
export const figmaVariants: FigmaVariant<SelectVariantProps>[] = cross({ type: types, size: sizes, state: states }).map((v) => ({
  name: figmaName(v),
  props: { type: v.type, size: v.size, isFilled: v.state === 'filled', hasError: v.state === 'error', disabled: v.state === 'disabled' },
  state: v.state === 'focus' ? ('focus' as InteractionState) : undefined,
}));
