import { figmaName, type FigmaVariant } from '../../components/shared/variants.ts';

export const figmaSet = 'KpiCard';
export type KpiCardVariantProps = { isExpanded: boolean };
/** Both Figma variants without dir (4 / 2). */
export const figmaVariants: FigmaVariant<KpiCardVariantProps>[] = [false, true].map((isExpanded) => ({ name: figmaName({ isExpanded }), props: { isExpanded } }));
