import preview from '../../../.storybook/preview';
import { VariantMatrix } from '../../components/shared/VariantMatrix';
import { sample } from '../../components/shared/story';
import { GroupedListGroup } from './GroupedListGroup';
import { GroupedListGroupSample } from './GroupedListGroup.preview';
import { figmaVariants } from './GroupedListGroup.variants';

const box = { margin: 0, padding: 0, inlineSize: 'var(--sandbox-kpi-card-width)' };
const meta = preview.meta({ title: 'Patterns/Containers/GroupedListGroup', component: GroupedListGroup, args: { title: '', children: null }, render: (_a, { globals }) => <ul style={box}><GroupedListGroupSample t={(en, ar) => sample(globals, en, ar)} /></ul> });
export const Default = meta.story({});
/** Both Figma variants (without dir). */
export const AllVariants = meta.story({ render: (_a, { globals }) => <VariantMatrix variants={figmaVariants} render={(p) => <ul style={box}><GroupedListGroupSample isExpanded={p.isExpanded} t={(en, ar) => sample(globals, en, ar)} /></ul>} /> });
