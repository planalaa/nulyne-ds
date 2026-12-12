import { figmaName, type FigmaVariant } from '../shared/variants.ts';

export const figmaSet = 'FeaturedIcon';
export const tones = ['info', 'warning', 'success', 'brand', 'accent', 'error'] as const;
export type FeaturedIconVariantProps = { tone: (typeof tones)[number] };
/** All 6 Figma variants (no dir). Helper set on the Data display page (142:104). */
export const figmaVariants: FigmaVariant<FeaturedIconVariantProps>[] = tones.map((tone) => ({ name: figmaName({ tone }), props: { tone } }));
