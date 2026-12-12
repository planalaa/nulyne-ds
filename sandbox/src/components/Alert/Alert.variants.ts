import { figmaName, type FigmaVariant } from '../shared/variants.ts';

export const figmaSet = 'Alert';
export const tones = ['info', 'success', 'warning', 'error'] as const;
export type AlertVariantProps = { tone: (typeof tones)[number] };
/** All 4 Figma variants without dir (8 / 2). */
export const figmaVariants: FigmaVariant<AlertVariantProps>[] = tones.map((tone) => ({ name: figmaName({ tone }), props: { tone } }));
