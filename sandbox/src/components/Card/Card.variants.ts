import { figmaName, type FigmaVariant } from '../shared/variants.ts';

export const figmaSet = 'Card';
export type CardVariantProps = { surface: 'default' | 'tinted'; isSelected?: boolean; isDisabled?: boolean };
/** All 6 Figma variants without dir (12 / 2): default surface × 5 states, tinted × default. hover / focus are CSS states. */
export const figmaVariants: FigmaVariant<CardVariantProps>[] = [
  { name: figmaName({ state: 'default', surface: 'default' }), props: { surface: 'default' } },
  { name: figmaName({ state: 'hover', surface: 'default' }), props: { surface: 'default' }, state: 'hover' },
  { name: figmaName({ state: 'focus', surface: 'default' }), props: { surface: 'default' }, state: 'focus' },
  { name: figmaName({ state: 'disabled', surface: 'default' }), props: { surface: 'default', isDisabled: true } },
  { name: figmaName({ state: 'selected', surface: 'default' }), props: { surface: 'default', isSelected: true } },
  { name: figmaName({ state: 'default', surface: 'tinted' }), props: { surface: 'tinted' } },
];
