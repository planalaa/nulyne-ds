import { figmaName, type FigmaVariant } from '../shared/variants.ts';

export const figmaSet = 'RatingDisplay';
export type RatingDisplayVariantProps = { value: number };
/** All 6 Figma variants without dir (12 / 2): value 0–5. */
export const figmaVariants: FigmaVariant<RatingDisplayVariantProps>[] = [0, 1, 2, 3, 4, 5].map((value) => ({ name: figmaName({ value }), props: { value } }));
