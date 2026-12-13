import { figmaName, type FigmaVariant } from '../../components/shared/variants.ts';

export const figmaSet = 'LibraryCard';
export type LibraryCardVariantProps = { kind: 'pillar' | 'model' | 'scoreScale' | 'levelScale' };
/** All 4 Figma variants without dir (8 / 2). */
export const figmaVariants: FigmaVariant<LibraryCardVariantProps>[] = (['pillar', 'model', 'scoreScale', 'levelScale'] as const).map((kind) => ({ name: figmaName({ kind }), props: { kind } }));
