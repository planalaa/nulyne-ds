import preview from '../../../.storybook/preview';
import { VariantMatrix } from '../shared/VariantMatrix';
import { TreeNodeIcon } from './TreeNodeIcon';
import { figmaVariants } from './TreeNodeIcon.variants';

const meta = preview.meta({ title: 'Components/Tree/TreeNodeIcon', component: TreeNodeIcon, args: { type: 'pillar' } });

export const Default = meta.story({});
/** All 4 Figma variants. */
export const AllVariants = meta.story({ render: () => <VariantMatrix variants={figmaVariants} render={(p) => <TreeNodeIcon {...p} />} /> });
export const Dimension = meta.story({ args: { type: 'dimension' } });
export const SubDimension = meta.story({ args: { type: 'subDimension' } });
export const Question = meta.story({ args: { type: 'question' } });
