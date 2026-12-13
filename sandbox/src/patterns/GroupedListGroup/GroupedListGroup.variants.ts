import { figmaName, type FigmaVariant } from '../../components/shared/variants.ts';

export const figmaSet = 'GroupedListGroup';
export type GroupedListGroupVariantProps = { isExpanded: boolean };
/** Both Figma variants without dir (4 / 2), in Figma order. */
export const figmaVariants: FigmaVariant<GroupedListGroupVariantProps>[] = [true, false].map((isExpanded) => ({ name: figmaName({ isExpanded }), props: { isExpanded } }));
