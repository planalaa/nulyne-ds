import preview from '../../../.storybook/preview';
import { VariantMatrix } from '../shared/VariantMatrix';
import { sample } from '../shared/story';
import { LineChart } from './LineChart';
import { LineChartSample } from './LineChart.preview';
import { figmaVariants } from './LineChart.variants';

const meta = preview.meta({ title: 'Components/Data display/LineChart', component: LineChart, args: { label: '', data: [] }, render: (_a, { globals }) => <div style={{ inlineSize: 'var(--sandbox-chart-width)' }}><LineChartSample points={5} t={(en, ar) => sample(globals, en, ar)} /></div> });
export const Default = meta.story({});
export const WithValueLabels = meta.story({ render: (_a, { globals }) => <div style={{ inlineSize: 'var(--sandbox-chart-width)' }}><LineChartSample points={5} hasValueLabels t={(en, ar) => sample(globals, en, ar)} /></div> });
/** Both Figma variants (without dir). */
export const AllVariants = meta.story({ render: (_a, { globals }) => <VariantMatrix variants={figmaVariants} render={(p) => <div style={{ inlineSize: 'var(--sandbox-chart-width)' }}><LineChartSample points={p.points} t={(en, ar) => sample(globals, en, ar)} /></div>} /> });
