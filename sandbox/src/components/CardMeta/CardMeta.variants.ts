import { figmaName, type FigmaVariant } from '../shared/variants.ts';

export const figmaSet = 'CardMeta';
export type CardMetaVariantProps = { layout: 'row' | 'stacked' };
/** Both Figma variants without dir (4 / 2). */
export const figmaVariants: FigmaVariant<CardMetaVariantProps>[] = (['row', 'stacked'] as const).map((layout) => ({ name: figmaName({ layout }), props: { layout } }));
