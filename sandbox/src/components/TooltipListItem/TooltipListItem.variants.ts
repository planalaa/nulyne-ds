import { figmaName, type FigmaVariant } from '../shared/variants.ts';

export const figmaSet = 'TooltipListItem';
export const tones = ['severe', 'critical', 'major', 'moderate', 'low', 'neutral'] as const;
export type TooltipListItemVariantProps = { tone: (typeof tones)[number] };
/** All 6 Figma variants without dir (12 / 2). */
export const figmaVariants: FigmaVariant<TooltipListItemVariantProps>[] = tones.map((tone) => ({ name: figmaName({ tone }), props: { tone } }));
