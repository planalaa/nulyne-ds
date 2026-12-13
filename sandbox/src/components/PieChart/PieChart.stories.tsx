import preview from '../../../.storybook/preview';
import { VariantMatrix } from '../shared/VariantMatrix';
import { sample } from '../shared/story';
import { PieChart } from './PieChart';
import { PieChartSample } from './PieChart.preview';
import { figmaVariants } from './PieChart.variants';

const meta = preview.meta({ title: 'Components/Data display/PieChart', component: PieChart, args: { label: '', data: [] }, render: (_a, { globals }) => <PieChartSample p={{ type: 'donut', palette: 'status' }} t={(en, ar) => sample(globals, en, ar)} /> });
export const Default = meta.story({});
/** All 4 Figma variants. */
export const AllVariants = meta.story({ render: (_a, { globals }) => <VariantMatrix variants={figmaVariants} render={(p) => <PieChartSample p={p} t={(en, ar) => sample(globals, en, ar)} />} /> });
