import { cross, figmaName, type FigmaVariant } from '../shared/variants.ts';

export const figmaSet = 'ProgressBar';
export const sizes = ['md', 'sm'] as const;
export const tones = ['neutral', 'success', 'warning', 'error'] as const;
/** Figma value order (audit C3-7 / F10). */
export const values = [0, 25, 50, 75, 100, 10, 20, 30, 40, 60, 70, 80, 90] as const;
export type ProgressBarVariantProps = { size: (typeof sizes)[number]; tone: (typeof tones)[number]; value: number };

/** All 104 Figma variants without dir (208 / 2). */
export const figmaVariants: FigmaVariant<ProgressBarVariantProps>[] = cross({ size: sizes, tone: tones, value: values }).map((v) => ({ name: figmaName(v), props: v }));
