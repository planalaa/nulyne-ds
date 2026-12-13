import { figmaName, type FigmaVariant } from '../shared/variants.ts';

export const figmaSet = 'ComparisonBarRow';
export type ComparisonBarRowVariantProps = { varianceTone: 'error' | 'success' | 'neutral' };
/** All 3 Figma variants without dir (6 / 2). */
export const figmaVariants: FigmaVariant<ComparisonBarRowVariantProps>[] = (['error', 'success', 'neutral'] as const).map((varianceTone) => ({ name: figmaName({ varianceTone }), props: { varianceTone } }));
