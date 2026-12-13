import { figmaName, type FigmaVariant } from '../../components/shared/variants.ts';

export const figmaSet = 'DetailItem';
export type DetailValueType = 'text' | 'badge' | 'link' | 'score' | 'rating' | 'textBadge';
export type DetailItemVariantProps = { layout: 'stacked' | 'inline'; valueType: DetailValueType; surface: 'default' | 'highlight' };
/** The 11 Figma variants without dir (22 / 2), in Figma order. */
const figma: [DetailItemVariantProps['layout'], DetailValueType, DetailItemVariantProps['surface']][] = [
  ['stacked', 'text', 'default'], ['stacked', 'badge', 'default'], ['stacked', 'link', 'default'], ['inline', 'text', 'default'], ['inline', 'badge', 'default'], ['inline', 'link', 'default'],
  ['stacked', 'score', 'default'], ['stacked', 'rating', 'default'], ['inline', 'text', 'highlight'], ['inline', 'textBadge', 'default'], ['stacked', 'textBadge', 'default'],
];
export const figmaVariants: FigmaVariant<DetailItemVariantProps>[] = figma.map(([layout, valueType, surface]) => ({ name: figmaName({ layout, valueType, surface }), props: { layout, valueType, surface } }));
