import preview from '../../../.storybook/preview';
import { VariantMatrix } from '../shared/VariantMatrix';
import { sample } from '../shared/story';
import { ChartLegendItem } from './ChartLegendItem';
import { figmaVariants } from './ChartLegendItem.variants';

const meta = preview.meta({ title: 'Components/Data display/ChartLegendItem', component: ChartLegendItem, args: { label: '' }, render: (args, { globals }) => <ul style={{ margin: 0, padding: 0 }}><ChartLegendItem {...args} label={sample(globals, 'Current Level', 'المستوى الحالي')} /></ul> });
export const Default = meta.story({});
/** All 6 Figma variants (without dir). */
export const AllVariants = meta.story({ render: (_a, { globals }) => <VariantMatrix variants={figmaVariants} render={(p) => <ul style={{ margin: 0, padding: 0 }}><ChartLegendItem series={p.series} label={sample(globals, 'Current Level', 'المستوى الحالي')} /></ul>} /> });
