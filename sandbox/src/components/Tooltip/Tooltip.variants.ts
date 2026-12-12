import { figmaName, type FigmaVariant } from '../shared/variants.ts';

export const figmaSet = 'Tooltip';
export const placements = ['top', 'bottom', 'start', 'end'] as const;
export type TooltipVariantProps = { placement: (typeof placements)[number] };
/** All 4 Figma variants without dir (8 / 2). */
export const figmaVariants: FigmaVariant<TooltipVariantProps>[] = placements.map((placement) => ({ name: figmaName({ placement }), props: { placement } }));
