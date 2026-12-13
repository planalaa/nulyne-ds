import { figmaName, type FigmaVariant } from '../../components/shared/variants.ts';

export const figmaSet = 'ToggleSection';
export type ToggleSectionVariantProps = { checked: boolean; disabled: boolean };
/** The 3 Figma variants without dir (6 / 2): on, off, off + disabled. */
const rows: [boolean, 'default' | 'disabled'][] = [[true, 'default'], [false, 'default'], [false, 'disabled']];
export const figmaVariants: FigmaVariant<ToggleSectionVariantProps>[] = rows.map(([checked, state]) => ({ name: figmaName({ checked, state }), props: { checked, disabled: state === 'disabled' } }));
