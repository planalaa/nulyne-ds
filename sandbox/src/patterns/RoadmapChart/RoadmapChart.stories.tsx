import preview from '../../../.storybook/preview';
import { VariantMatrix } from '../../components/shared/VariantMatrix';
import { sample } from '../../components/shared/story';
import { RoadmapChart } from './RoadmapChart';
import { RoadmapChartSample } from './RoadmapChart.preview';
import { figmaVariants } from './RoadmapChart.variants';

const box = { inlineSize: 'var(--sandbox-content-width)', maxInlineSize: '100%' };
const meta = preview.meta({ title: 'Patterns/Data blocks/RoadmapChart', component: RoadmapChart, args: { title: '', periods: [], groups: [], label: '' }, render: (_a, { globals }) => <div style={box}><RoadmapChartSample scale="year" t={(en, ar) => sample(globals, en, ar)} /></div> });
export const Default = meta.story({});
/** Both Figma variants (without dir). */
export const AllVariants = meta.story({ render: (_a, { globals }) => <VariantMatrix variants={figmaVariants} render={(p) => <div style={box}><RoadmapChartSample scale={p.scale} t={(en, ar) => sample(globals, en, ar)} /></div>} /> });
