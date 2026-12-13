import { cross, figmaName, type FigmaVariant } from '../shared/variants.ts';

export const figmaSet = 'PillarWheelPoint';
export type PillarWheelPointVariantProps = { tone: 'success' | 'warning' | 'error'; side: 'start' | 'end' };
/** All 6 Figma variants without dir (12 / 2): tone × side. */
export const figmaVariants: FigmaVariant<PillarWheelPointVariantProps>[] = cross({ tone: ['success', 'warning', 'error'] as const, side: ['start', 'end'] as const }).map((p) => ({ name: figmaName(p), props: p }));
