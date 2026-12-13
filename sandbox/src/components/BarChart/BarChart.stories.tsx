import preview from '../../../.storybook/preview';
import { VariantMatrix } from '../shared/VariantMatrix';
import { sample } from '../shared/story';
import { BarChart } from './BarChart';
import { BarChartSample } from './BarChart.preview';
import { figmaVariants } from './BarChart.variants';

const meta = preview.meta({ title: 'Components/Data display/BarChart', component: BarChart, args: { label: '', data: [] }, render: (_a, { globals }) => <div style={{ inlineSize: 'var(--sandbox-chart-width)' }}><BarChartSample p={{ palette: 'status' }} t={(en, ar) => sample(globals, en, ar)} /></div> });
export const Default = meta.story({});
export const Series = meta.story({ render: (_a, { globals }) => <div style={{ inlineSize: 'var(--sandbox-chart-width)' }}><BarChartSample p={{ palette: 'series' }} t={(en, ar) => sample(globals, en, ar)} /></div> });
/** Both Figma variants (without dir). */
export const AllVariants = meta.story({ render: (_a, { globals }) => <VariantMatrix variants={figmaVariants} render={(p) => <div style={{ inlineSize: 'var(--sandbox-chart-width)' }}><BarChartSample p={p} t={(en, ar) => sample(globals, en, ar)} /></div>} /> });
