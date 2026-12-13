import preview from '../../../.storybook/preview';
import { VariantMatrix } from '../shared/VariantMatrix';
import { sample } from '../shared/story';
import { RadarChart } from './RadarChart';
import { RadarChartSample } from './RadarChart.preview';
import { figmaVariants } from './RadarChart.variants';

const meta = preview.meta({ title: 'Components/Data display/RadarChart', component: RadarChart, args: { label: '', data: [] }, render: (_a, { globals }) => <RadarChartSample axes={5} t={(en, ar) => sample(globals, en, ar)} /> });
export const Default = meta.story({});
export const EightAxes = meta.story({ render: (_a, { globals }) => <RadarChartSample axes={8} t={(en, ar) => sample(globals, en, ar)} /> });
/** Both Figma variants (without dir). */
export const AllVariants = meta.story({ render: (_a, { globals }) => <VariantMatrix variants={figmaVariants} render={(p) => <RadarChartSample axes={p.axes} t={(en, ar) => sample(globals, en, ar)} />} /> });
