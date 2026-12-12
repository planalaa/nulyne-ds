import { figmaName, type FigmaVariant } from '../shared/variants.ts';

export const figmaSet = 'CardActions';
export type CardActionsVariantProps = { actions: 'one' | 'two' };
/** Both Figma variants without dir (4 / 2). */
export const figmaVariants: FigmaVariant<CardActionsVariantProps>[] = (['one', 'two'] as const).map((actions) => ({ name: figmaName({ actions }), props: { actions } }));
