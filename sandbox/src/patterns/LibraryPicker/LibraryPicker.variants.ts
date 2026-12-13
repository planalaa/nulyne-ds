import { figmaName, type FigmaVariant } from '../../components/shared/variants.ts';

export const figmaSet = 'LibraryPicker';
export type LibraryPickerVariantProps = { state: 'results' | 'noResults' | 'grouped' | 'checklist' };
/** The 4 Figma variants without dir (8 / 2). */
export const figmaVariants: FigmaVariant<LibraryPickerVariantProps>[] = (['results', 'noResults', 'grouped', 'checklist'] as const).map((state) => ({ name: figmaName({ state }), props: { state } }));
