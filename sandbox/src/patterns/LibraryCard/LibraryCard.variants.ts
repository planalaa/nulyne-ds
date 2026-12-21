import { figmaName, type FigmaVariant } from '../../components/shared/variants.ts';

export const figmaSet = 'LibraryCard';
export type LibraryCardVariantProps = { kind: 'pillar' | 'model' | 'scoreScale' | 'levelScale' | 'template' };
/** All 5 Figma variants without dir (10 / 2). */
export const figmaVariants: FigmaVariant<LibraryCardVariantProps>[] = (['pillar', 'model', 'scoreScale', 'levelScale', 'template'] as const).map((kind) => ({ name: figmaName({ kind }), props: { kind } }));
