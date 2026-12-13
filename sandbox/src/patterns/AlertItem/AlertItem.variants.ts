import { figmaName, type FigmaVariant } from '../../components/shared/variants.ts';

export const figmaSet = 'AlertItem';
export type AlertItemVariantProps = { tone: 'error' | 'warning' | 'info' };
/** The 3 Figma variants without dir (6 / 2). */
export const figmaVariants: FigmaVariant<AlertItemVariantProps>[] = (['error', 'warning', 'info'] as const).map((tone) => ({ name: figmaName({ tone }), props: { tone } }));
