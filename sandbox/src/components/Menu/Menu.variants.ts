import { figmaName, type FigmaVariant } from '../shared/variants.ts';

export const figmaSet = 'Menu';
export type MenuVariantProps = { selection: 'single' | 'multi' };
/** Both Figma variants without dir (4 / 2). */
export const figmaVariants: FigmaVariant<MenuVariantProps>[] = (['single', 'multi'] as const).map((selection) => ({ name: figmaName({ selection }), props: { selection } }));
