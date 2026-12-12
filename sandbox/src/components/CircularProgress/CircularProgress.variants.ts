import { cross, figmaName, type FigmaVariant } from '../shared/variants.ts';

export const figmaSet = 'CircularProgress';
export const sizes = ['sm', 'lg', 'md'] as const;
export const tones = ['neutral', 'success', 'warning', 'error'] as const;
export const values = [0, 25, 50, 75, 100] as const;
export type CircularProgressVariantProps = { size: 'sm' | 'md' | 'lg'; tone: (typeof tones)[number]; value: number };

/** All 60 Figma variants (no dir): size × tone × value, in Figma order (F10). */
export const figmaVariants: FigmaVariant<CircularProgressVariantProps>[] = cross({ size: sizes, tone: tones, value: values }).map((v) => ({ name: figmaName(v), props: v }));
