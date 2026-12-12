import { figmaName, type FigmaVariant } from '../shared/variants.ts';

export const figmaSet = 'FactCard';
export const tones = ['neutral', 'warning', 'success'] as const;
export type FactCardVariantProps = { tone: (typeof tones)[number] };
/** All 3 Figma variants without dir (6 / 2). */
export const figmaVariants: FigmaVariant<FactCardVariantProps>[] = tones.map((tone) => ({ name: figmaName({ tone }), props: { tone } }));
