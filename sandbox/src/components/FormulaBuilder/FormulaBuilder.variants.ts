import { figmaName, type FigmaVariant } from '../shared/variants.ts';

export const figmaSet = 'FormulaBuilder';
export const modes = ['edit', 'readOnly'] as const;
export type FormulaBuilderVariantProps = { mode: (typeof modes)[number] };
/** Both Figma variants without dir (4 / 2). */
export const figmaVariants: FigmaVariant<FormulaBuilderVariantProps>[] = modes.map((mode) => ({ name: figmaName({ mode }), props: { mode } }));
