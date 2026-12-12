import { figmaName, type FigmaVariant, type InteractionState } from '../shared/variants.ts';

export const figmaSet = 'MenuItem';
export const sizes = ['md', 'sm'] as const;
export const types = ['default', 'dot', 'error'] as const;
export type MenuItemVariantProps = { size: (typeof sizes)[number]; type: (typeof types)[number]; isCheckbox: boolean; isSelected: boolean; disabled: boolean };

const states = ['default', 'hover', 'selected', 'disabled'] as const;
/** All 38 Figma variants without dir (76 / 2): default and dot × isCheckbox × 4 states, error (no checkbox, no selected) × 3, per size. */
export const figmaVariants: FigmaVariant<MenuItemVariantProps>[] = [];
for (const size of sizes) {
  for (const type of ['default', 'dot'] as const)
    for (const isCheckbox of [false, true])
      for (const state of states) figmaVariants.push(v(size, type, isCheckbox, state));
}
for (const size of sizes) for (const state of ['default', 'hover', 'disabled'] as const) figmaVariants.push(v(size, 'error', false, state));

function v(size: MenuItemVariantProps['size'], type: MenuItemVariantProps['type'], isCheckbox: boolean, state: (typeof states)[number]): FigmaVariant<MenuItemVariantProps> {
  return {
    name: figmaName({ size, type, isCheckbox: String(isCheckbox), state }),
    props: { size, type, isCheckbox, isSelected: state === 'selected', disabled: state === 'disabled' },
    state: state === 'hover' ? ('hover' as InteractionState) : undefined,
  };
}
