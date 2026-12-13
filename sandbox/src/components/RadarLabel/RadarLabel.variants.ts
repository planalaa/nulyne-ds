import { figmaName, type FigmaVariant } from '../shared/variants.ts';

export const figmaSet = 'RadarLabel';
export type RadarLabelVariantProps = { tone: 'success' | 'warning' | 'error' | 'neutral' };
/** All 4 Figma variants without dir (8 / 2). */
export const figmaVariants: FigmaVariant<RadarLabelVariantProps>[] = (['success', 'warning', 'error', 'neutral'] as const).map((tone) => ({ name: figmaName({ tone }), props: { tone } }));
