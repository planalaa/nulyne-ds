import { figmaName, type FigmaVariant } from '../shared/variants.ts';

export const figmaSet = 'ScoreCard';
export type ScoreCardVariantProps = { tone: 'neutral' | 'error' | 'success'; isSelected?: boolean };
/** All 6 Figma variants without dir (12 / 2), in Figma order. */
const order: [ScoreCardVariantProps['tone'], 'default' | 'selected'][] = [['success', 'default'], ['success', 'selected'], ['neutral', 'default'], ['error', 'default'], ['neutral', 'selected'], ['error', 'selected']];
export const figmaVariants: FigmaVariant<ScoreCardVariantProps>[] = order.map(([tone, state]) => ({ name: figmaName({ tone, state }), props: { tone, isSelected: state === 'selected' } }));
