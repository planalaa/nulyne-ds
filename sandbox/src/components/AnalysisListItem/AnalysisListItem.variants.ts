import { cross, figmaName, type FigmaVariant } from '../shared/variants.ts';

export const figmaSet = 'AnalysisListItem';
export type AnalysisListItemVariantProps = { isSelected: boolean; isClosing: boolean };
/** All 4 Figma variants without dir (8 / 2). */
export const figmaVariants: FigmaVariant<AnalysisListItemVariantProps>[] = cross({ state: ['default', 'selected'] as const, isClosing: [false, true] }).map((v) => ({
  name: figmaName({ state: v.state, isClosing: String(v.isClosing) }),
  props: { isSelected: v.state === 'selected', isClosing: v.isClosing },
}));
