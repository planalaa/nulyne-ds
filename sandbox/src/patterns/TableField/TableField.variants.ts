import { figmaName, type FigmaVariant } from '../../components/shared/variants.ts';

export const figmaSet = 'TableField';
export type TableFieldVariantProps = { state: 'filled' | 'empty' };
/** The 2 Figma variants without dir (4 / 2). */
export const figmaVariants: FigmaVariant<TableFieldVariantProps>[] = (['filled', 'empty'] as const).map((state) => ({ name: figmaName({ state }), props: { state } }));
