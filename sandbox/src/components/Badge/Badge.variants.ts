import { figmaName, type FigmaVariant, type InteractionState } from '../shared/variants.ts';

export const figmaSet = 'Badge';

export const variants = ['subtle', 'outline', 'solid', 'selectable'] as const;
export const tones = ['neutral', 'brand', 'info', 'success', 'warning', 'error', 'accent'] as const;
export const selectableStates = ['default', 'hover', 'focus', 'selected', 'disabled'] as const;

export type BadgeVariantProps = { variant: (typeof variants)[number]; tone: (typeof tones)[number]; isSelected: boolean; disabled: boolean };

/** All 26 Figma variants without dir (52 / 2): 3 variants × 7 tones (state default) + selectable neutral × 5 states. */
export const figmaVariants: FigmaVariant<BadgeVariantProps>[] = [
  ...(['subtle', 'outline', 'solid'] as const).flatMap((variant) =>
    tones.map((tone) => ({ name: figmaName({ variant, tone, state: 'default' }), props: { variant, tone, isSelected: false, disabled: false } })),
  ),
  ...selectableStates.map((state) => ({
    name: figmaName({ variant: 'selectable', tone: 'neutral', state }),
    props: { variant: 'selectable' as const, tone: 'neutral' as const, isSelected: state === 'selected', disabled: state === 'disabled' },
    state: state === 'hover' || state === 'focus' ? (state as InteractionState) : undefined,
  })),
];
