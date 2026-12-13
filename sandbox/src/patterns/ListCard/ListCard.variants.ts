import { cross, figmaName, type FigmaVariant } from '../../components/shared/variants.ts';

export const figmaSet = 'ListCard';
export type ListCardVariantProps = { tone: 'neutral' | 'success' | 'error' | 'accent'; surface: 'card' | 'tinted' };
/** All 8 Figma variants without dir (16 / 2): tone × surface. */
export const figmaVariants: FigmaVariant<ListCardVariantProps>[] = cross({ tone: ['neutral', 'success', 'error', 'accent'] as const, surface: ['card', 'tinted'] as const }).map((p) => ({ name: figmaName(p), props: p }));
