import { figmaName, type FigmaVariant } from '../../components/shared/variants.ts';

export const figmaSet = 'FormSection';
export type FormSectionVariantProps = { columns: 1 | 2 };
/** The 2 Figma variants without dir (4 / 2). */
export const figmaVariants: FigmaVariant<FormSectionVariantProps>[] = ([1, 2] as const).map((columns) => ({ name: figmaName({ columns }), props: { columns } }));
