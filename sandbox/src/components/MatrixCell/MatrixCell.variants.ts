import { cross, figmaName, type FigmaVariant } from '../shared/variants.ts';

export const figmaSet = 'MatrixCell';
export const tones = ['success', 'warning', 'error', 'accent', 'neutral', 'info'] as const;
export const states = ['default', 'faded', 'selected'] as const;
export type MatrixCellVariantProps = { tone: (typeof tones)[number] | 'empty'; state: (typeof states)[number] };

/** All 19 Figma variants without dir (38 / 2): 6 tones × 3 states, plus empty (default only). */
export const figmaVariants: FigmaVariant<MatrixCellVariantProps>[] = [
  ...cross({ tone: tones, state: states }),
  { tone: 'empty' as const, state: 'default' as const },
].map((p) => ({ name: figmaName(p), props: p }));
