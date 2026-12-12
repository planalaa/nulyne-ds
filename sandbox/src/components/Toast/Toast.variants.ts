import { figmaName, type FigmaVariant } from '../shared/variants.ts';

export const figmaSet = 'Toast';
export const tones = ['neutral', 'progress', 'error'] as const;
export type ToastVariantProps = { tone: (typeof tones)[number] };
/** All 3 Figma variants without dir (6 / 2). */
export const figmaVariants: FigmaVariant<ToastVariantProps>[] = tones.map((tone) => ({ name: figmaName({ tone }), props: { tone } }));
