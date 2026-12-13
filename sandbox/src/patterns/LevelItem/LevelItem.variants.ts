import { figmaName, type FigmaVariant } from '../../components/shared/variants.ts';

export const figmaSet = 'LevelItem';
export type LevelItemVariantProps = { level: 1 | 2 | 3 | 4 | 5 };
/** All 5 Figma variants without dir (10 / 2). */
export const figmaVariants: FigmaVariant<LevelItemVariantProps>[] = ([1, 2, 3, 4, 5] as const).map((level) => ({ name: figmaName({ level }), props: { level } }));
