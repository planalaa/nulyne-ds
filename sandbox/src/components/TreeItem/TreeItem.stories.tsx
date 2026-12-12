import preview from '../../../.storybook/preview';
import { VariantMatrix } from '../shared/VariantMatrix';
import { pseudo, sample } from '../shared/story';
import { TreeItem } from './TreeItem';
import { figmaVariants } from './TreeItem.variants';

type G = Record<string, unknown>;
const copy = (g: G) => ({ title: sample(g, 'Strategy & Governance', 'الاستراتيجية والحوكمة'), description: sample(g, 'Evaluates the effectiveness of governance', 'يقيّم فعالية الإدارة والحوكمة') });
const tree = (node: React.ReactNode) => <div role="tree" aria-label="Preview" style={{ inlineSize: 'var(--nl-filter-bar-search-max-width)' }}>{node}</div>;

const meta = preview.meta({ title: 'Components/Tree/TreeItem', component: TreeItem, args: { variant: 'outline', level: 1, isExpanded: true, isSelected: false, icon: 'pillar', count: '14 Items' }, render: (args, { globals }) => tree(<TreeItem {...args} {...copy(globals)} />) });
export const Default = meta.story({});
/** All 64 Figma variants (without dir): variant × level × isExpanded × state. Hover and focus are forced. */
export const AllVariants = meta.story({ render: (_a, { globals }) => <VariantMatrix variants={figmaVariants} render={(p) => tree(<TreeItem {...p} {...copy(globals)} />)} /> });
export const Hover = meta.story({ parameters: pseudo.hover });
export const Selected = meta.story({ args: { isSelected: true } });
export const Builder = meta.story({ args: { variant: 'builder', hasDragHandle: true } });
