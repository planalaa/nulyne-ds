import { figmaName, type FigmaVariant } from '../../components/shared/variants.ts';

export const figmaSet = 'DataPanel';
export type DataPanelVariantProps = { content: 'table' | 'empty' };
/** Both Figma variants without dir (4 / 2). */
export const figmaVariants: FigmaVariant<DataPanelVariantProps>[] = (['table', 'empty'] as const).map((content) => ({ name: figmaName({ content }), props: { content } }));
