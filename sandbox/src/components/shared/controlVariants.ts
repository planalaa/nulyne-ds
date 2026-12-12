import { cross, figmaName, type FigmaVariant, type InteractionState } from './variants.ts';

/** Checkbox, Radio and Toggle share state=[default, hover, focus, disabled]. */
export function controlVariants<C extends string | boolean>(checkedValues: readonly C[]): FigmaVariant<{ checked: C; disabled: boolean }>[] {
  return cross({ checked: checkedValues, state: ['default', 'hover', 'focus', 'disabled'] as const }).map((v) => ({
    name: figmaName(v),
    props: { checked: v.checked, disabled: v.state === 'disabled' },
    state: v.state === 'hover' || v.state === 'focus' ? (v.state as InteractionState) : undefined,
  }));
}
