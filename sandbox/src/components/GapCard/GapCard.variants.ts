import { figmaName, type FigmaVariant } from '../shared/variants.ts';

export const figmaSet = 'GapCard';
export type GapCardVariantProps = { layout: 'default' | 'compact'; tone: 'neutral' | 'error' | 'success' };
/** All 3 Figma variants without dir (6 / 2): default neutral; compact error / success. */
export const figmaVariants: FigmaVariant<GapCardVariantProps>[] = [
  { layout: 'default' as const, tone: 'neutral' as const },
  { layout: 'compact' as const, tone: 'error' as const },
  { layout: 'compact' as const, tone: 'success' as const },
].map((p) => ({ name: figmaName(p), props: p }));
