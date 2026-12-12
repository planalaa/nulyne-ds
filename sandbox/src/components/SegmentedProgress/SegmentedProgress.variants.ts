import { figmaName, type FigmaVariant } from '../shared/variants.ts';

export const figmaSet = 'SegmentedProgress';
export type SegmentedProgressVariantProps = { count: 10 | 5; value: number; tone: 'neutral' | 'success' };

const tens = [0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100];
const fifths = [0, 20, 40, 60, 80, 100];

/** All 23 Figma variants without dir (46 / 2): count 10 × 11 values (neutral); count 5 × 6 values × neutral / success. */
export const figmaVariants: FigmaVariant<SegmentedProgressVariantProps>[] = [
  ...tens.map((value) => ({ count: 10 as const, value, tone: 'neutral' as const })),
  ...fifths.map((value) => ({ count: 5 as const, value, tone: 'neutral' as const })),
  ...fifths.map((value) => ({ count: 5 as const, value, tone: 'success' as const })),
].map((p) => ({ name: figmaName(p), props: p }));
