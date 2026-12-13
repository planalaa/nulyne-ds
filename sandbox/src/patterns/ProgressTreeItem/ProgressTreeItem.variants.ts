import { figmaName, type FigmaVariant } from '../../components/shared/variants.ts';

export const figmaSet = 'ProgressTreeItem';
export type ProgressTreeItemVariantProps = { level: 'goal' | 'initiative' | 'project'; isExpanded: boolean };
/** The 5 Figma variants without dir (10 / 2): goal and initiative × expanded, project (leaf). */
const figma: [ProgressTreeItemVariantProps['level'], boolean][] = [['goal', false], ['goal', true], ['initiative', false], ['initiative', true], ['project', false]];
export const figmaVariants: FigmaVariant<ProgressTreeItemVariantProps>[] = figma.map(([level, isExpanded]) => ({ name: figmaName({ level, isExpanded }), props: { level, isExpanded } }));
