import { figmaName, type FigmaVariant } from '../shared/variants.ts';

export const figmaSet = 'ConfirmDialog';
export const tones = ['success', 'warning', 'neutral', 'error'] as const;
export type ConfirmDialogVariantProps = { tone: (typeof tones)[number] };
/** All 4 Figma variants without dir (8 / 2). */
export const figmaVariants: FigmaVariant<ConfirmDialogVariantProps>[] = tones.map((tone) => ({ name: figmaName({ tone }), props: { tone } }));
