import { figmaName, type FigmaVariant } from '../../components/shared/variants.ts';

export const figmaSet = 'ModalForm';
export const forms = ['item', 'question', 'createPillar', 'changePassword', 'createList', 'createContact', 'createScoreScaleRange', 'createScoreScaleFixed', 'createLevelScale', 'createStrategyDraftExists', 'createStrategySelectWorkshop', 'createStrategyNoWorkshop', 'createStrategyGenerating', 'createStrategyConfiguration', 'createStrategyConfigurationAligned', 'createStrategyConfigurationPrograms', 'createStrategy'] as const;
export type ModalFormVariantProps = { form: (typeof forms)[number] };
/** The 17 Figma variants without dir (34 / 2): one composition per form, driven by ModalForm.config.tsx (step 09 D1 A). */
export const figmaVariants: FigmaVariant<ModalFormVariantProps>[] = forms.map((form) => ({ name: figmaName({ form }), props: { form } }));
