import { cross, figmaName, type FigmaVariant } from '../shared/variants.ts';

export const figmaSet = 'PieChart';
export type PieChartVariantProps = { type: 'pie' | 'donut'; palette: 'series' | 'status' };
/** All 4 Figma variants (no dir), in Figma order: type × palette. */
export const figmaVariants: FigmaVariant<PieChartVariantProps>[] = cross({ palette: ['series', 'status'] as const, type: ['pie', 'donut'] as const }).map(({ type, palette }) => ({ name: figmaName({ type, palette }), props: { type, palette } }));
