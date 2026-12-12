import { cross, figmaName, type FigmaVariant, type InteractionState } from '../shared/variants.ts';

export const figmaSet = 'ChoiceCard';
export const types = ['radio', 'checkbox', 'button', 'tile'] as const;
export const states = ['default', 'hover', 'focus', 'selected', 'disabled'] as const;
export type ChoiceCardVariantProps = { type: (typeof types)[number]; size: 'md' | 'compact'; checked: boolean; disabled: boolean };

/** All 25 Figma variants without dir (50 / 2): 4 types × 5 states (md), plus radio × 5 states (compact). */
export const figmaVariants: FigmaVariant<ChoiceCardVariantProps>[] = [
  ...cross({ type: types, state: states }).map((v) => ({ ...v, size: 'md' as const })),
  ...states.map((state) => ({ type: 'radio' as const, state, size: 'compact' as const })),
].map((v) => ({
  name: figmaName({ type: v.type, state: v.state, size: v.size }),
  props: { type: v.type, size: v.size, checked: v.state === 'selected', disabled: v.state === 'disabled' },
  state: v.state === 'hover' || v.state === 'focus' ? (v.state as InteractionState) : undefined,
}));
