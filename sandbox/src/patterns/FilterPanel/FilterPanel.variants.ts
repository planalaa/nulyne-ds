import { figmaName, type FigmaVariant } from '../../components/shared/variants.ts';

export const figmaSet = 'FilterPanel';
export type FilterPanelVariantProps = { isExpanded: boolean };
/** The 2 Figma variants without dir (4 / 2). */
export const figmaVariants: FigmaVariant<FilterPanelVariantProps>[] = [true, false].map((isExpanded) => ({ name: figmaName({ isExpanded }), props: { isExpanded } }));
