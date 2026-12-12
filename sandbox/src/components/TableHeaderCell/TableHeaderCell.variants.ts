import { figmaName, type FigmaVariant } from '../shared/variants.ts';

export const figmaSet = 'TableHeaderCell';
export type TableHeaderCellVariantProps = { type: 'text' | 'checkbox'; sort: 'none' | 'unsorted' | 'ascending' | 'descending'; align: 'start' | 'end' | 'center' };

const sorts = ['none', 'unsorted', 'ascending', 'descending'] as const;
/** All 10 Figma variants without dir (20 / 2): text × 4 sorts × start / end; checkbox; text center. */
export const figmaVariants: FigmaVariant<TableHeaderCellVariantProps>[] = [
  ...(['start', 'end'] as const).flatMap((align) => sorts.map((sort) => ({ type: 'text' as const, sort, align }))),
  { type: 'checkbox' as const, sort: 'none' as const, align: 'start' as const },
  { type: 'text' as const, sort: 'none' as const, align: 'center' as const },
].map((p) => ({ name: figmaName(p), props: p }));
