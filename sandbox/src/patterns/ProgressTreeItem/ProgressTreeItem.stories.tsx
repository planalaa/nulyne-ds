import preview from '../../../.storybook/preview';
import { VariantMatrix } from '../../components/shared/VariantMatrix';
import { sample } from '../../components/shared/story';
import { ProgressTreeItem } from './ProgressTreeItem';
import { ProgressTreeItemSample } from './ProgressTreeItem.preview';
import { figmaVariants } from './ProgressTreeItem.variants';

const box = { inlineSize: 'var(--sandbox-kpi-card-width)', maxInlineSize: '100%' };
const meta = preview.meta({ title: 'Patterns/Data blocks/ProgressTreeItem', component: ProgressTreeItem, args: { title: '', progress: 0 }, render: (_a, { globals }) => <div style={box}><ProgressTreeItemSample live p={{ level: 'goal', isExpanded: false }} t={(en, ar) => sample(globals, en, ar)} /></div> });
export const Default = meta.story({});
/** All 5 Figma variants (without dir). */
export const AllVariants = meta.story({ render: (_a, { globals }) => <VariantMatrix variants={figmaVariants} render={(p) => <div style={box}><ProgressTreeItemSample p={p} t={(en, ar) => sample(globals, en, ar)} /></div>} /> });
