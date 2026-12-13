import preview from '../../../.storybook/preview';
import { VariantMatrix } from '../../components/shared/VariantMatrix';
import { sample } from '../../components/shared/story';
import { LevelItem } from './LevelItem';
import { figmaVariants } from './LevelItem.variants';

const labels: [string, string][] = [['Initial (0–20%)', 'أولي (0–20%)'], ['Repeatable (21–40%)', 'قابل للتكرار (21–40%)'], ['Defined (41–60%)', 'محدد (41–60%)'], ['Managed (61–80%)', 'مُدار (61–80%)'], ['Optimized (81–100%)', 'مُحسَّن (81–100%)']];
const meta = preview.meta({ title: 'Patterns/Builders/LevelItem', component: LevelItem, args: { label: '' }, render: (_a, { globals }) => <ul style={{ margin: 0, padding: 0 }}><LevelItem level={1} label={sample(globals, ...labels[0])} /></ul> });
export const Default = meta.story({});
/** All 5 Figma variants (without dir). */
export const AllVariants = meta.story({ render: (_a, { globals }) => <VariantMatrix variants={figmaVariants} render={(p) => <ul style={{ margin: 0, padding: 0 }}><LevelItem level={p.level} label={sample(globals, ...labels[p.level - 1])} /></ul>} /> });
