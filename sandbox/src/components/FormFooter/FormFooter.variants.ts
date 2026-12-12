import { figmaName, type FigmaVariant } from '../shared/variants.ts';

export const figmaSet = 'FormFooter';
export type FormFooterVariantProps = { layout: 'bar' | 'inline' };
/** Both Figma variants without dir (4 / 2). */
export const figmaVariants: FigmaVariant<FormFooterVariantProps>[] = (['bar', 'inline'] as const).map((layout) => ({ name: figmaName({ layout }), props: { layout } }));
