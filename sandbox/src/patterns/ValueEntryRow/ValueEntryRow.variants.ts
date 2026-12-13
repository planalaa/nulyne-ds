import { figmaName, type FigmaVariant } from '../../components/shared/variants.ts';

export const figmaSet = 'ValueEntryRow';
export type ValueEntryRowVariantProps = { mode: 'edit' | 'readOnly' };
/** The 2 Figma variants without dir (4 / 2). */
export const figmaVariants: FigmaVariant<ValueEntryRowVariantProps>[] = (['edit', 'readOnly'] as const).map((mode) => ({ name: figmaName({ mode }), props: { mode } }));
