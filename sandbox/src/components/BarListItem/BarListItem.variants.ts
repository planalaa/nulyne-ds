import { cross, figmaName, type FigmaVariant } from '../shared/variants.ts';

export const figmaSet = 'BarListItem';
export type BarListItemVariantProps = { tone: 'neutral' | 'success' | 'warning' | 'error'; size: 'md' | 'sm' };
/** All 8 Figma variants without dir (16 / 2). */
export const figmaVariants: FigmaVariant<BarListItemVariantProps>[] = cross({ tone: ['neutral', 'success', 'warning', 'error'] as const, size: ['md', 'sm'] as const }).map((v) => ({ name: figmaName(v), props: v }));
