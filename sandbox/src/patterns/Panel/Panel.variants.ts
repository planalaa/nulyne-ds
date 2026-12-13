import { figmaName, type FigmaVariant } from '../../components/shared/variants.ts';

export const figmaSet = 'Panel';
export type PanelVariantProps = { density: 'compact' | 'comfortable' };
/** Both Figma variants without dir (4 / 2). */
export const figmaVariants: FigmaVariant<PanelVariantProps>[] = (['compact', 'comfortable'] as const).map((density) => ({ name: figmaName({ density }), props: { density } }));
