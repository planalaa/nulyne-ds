import { figmaName, type FigmaVariant } from '../../components/shared/variants.ts';

export const figmaSet = 'ChangeElementDialog';
export type ChangeElement = 'aspiration' | 'mission' | 'value' | 'pillar' | 'goal' | 'enabler' | 'initiative' | 'project';
export type ChangeMode = 'add' | 'edit' | 'revise' | 'published';
export type ChangeForm = 'default' | 'manualScore' | 'ownerFields';
export type ChangeElementDialogVariantProps = { element: ChangeElement; mode: ChangeMode; form: ChangeForm };
/** The 34 Figma variants without dir (68 / 2), in Figma order; one shell, driven by ChangeElementDialog.config.tsx (step 09 D1 A). */
const rows: [ChangeElement, ChangeMode[], ChangeForm][] = [['aspiration', ['add', 'edit', 'revise'], 'default'], ['mission', ['add', 'edit', 'revise'], 'default'], ['pillar', ['add', 'edit', 'revise', 'published'], 'default'], ['goal', ['add', 'edit', 'revise', 'published'], 'default'], ['initiative', ['add', 'edit', 'revise', 'published'], 'default'], ['project', ['add', 'edit', 'revise', 'published'], 'default'], ['enabler', ['add', 'edit', 'revise', 'published'], 'default'], ['enabler', ['add', 'edit'], 'ownerFields'], ['value', ['add', 'edit', 'revise', 'published'], 'default'], ['value', ['add', 'edit'], 'manualScore']];
export const figmaVariants: FigmaVariant<ChangeElementDialogVariantProps>[] = rows.flatMap(([element, modes, form]) => modes.map((mode) => ({ name: figmaName({ element, mode, form }), props: { element, mode, form } })));
