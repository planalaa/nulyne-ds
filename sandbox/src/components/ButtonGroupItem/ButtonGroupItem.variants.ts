import { cross, figmaName, type FigmaVariant, type InteractionState } from '../shared/variants.ts';

export const figmaSet = 'ButtonGroupItem';

export const positions = ['start', 'middle', 'end', 'only'] as const;
export const states = ['default', 'selected', 'focus'] as const;
export const sizes = ['sm', 'md', 'lg'] as const;

/** position and selected are not props of the item: the preview places it in a group (handoff §5). */
export type ButtonGroupItemVariantProps = { position: (typeof positions)[number]; isSelected: boolean; size: (typeof sizes)[number] };

/** All 36 Figma variants without dir (72 / 2). */
export const figmaVariants: FigmaVariant<ButtonGroupItemVariantProps>[] = cross({ position: positions, state: states, size: sizes }).map((v) => ({
  name: figmaName(v),
  props: { position: v.position, isSelected: v.state === 'selected', size: v.size },
  state: v.state === 'focus' ? ('focus' as InteractionState) : undefined,
}));
