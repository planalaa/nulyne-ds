import { cross, figmaName, type FigmaVariant } from '../shared/variants.ts';

export const figmaSet = 'StatCard';
export type StatCardVariantProps = { tone: 'neutral' | 'info'; trend: 'increase' | 'decrease' };
/** All 4 Figma variants without dir (8 / 2): tone × trend. */
export const figmaVariants: FigmaVariant<StatCardVariantProps>[] = cross({ tone: ['neutral', 'info'] as const, trend: ['increase', 'decrease'] as const }).map((p) => ({ name: figmaName(p), props: p }));
