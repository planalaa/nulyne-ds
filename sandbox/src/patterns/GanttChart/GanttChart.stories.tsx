import preview from '../../../.storybook/preview';
import { VariantMatrix } from '../../components/shared/VariantMatrix';
import { sample } from '../../components/shared/story';
import { GanttChartSample } from './GanttChart.preview';
import { figmaVariants } from './GanttChart.variants';

const box = { inlineSize: 'var(--sandbox-content-width)', maxInlineSize: '100%' };
const meta = preview.meta({ title: 'Patterns/Planning and libraries/GanttChart', render: (_a, { globals }) => <div style={box}><GanttChartSample layout={'editions'} t={(en, ar) => sample(globals, en, ar)} /></div> });
export const Default = meta.story({});
/** All Figma variants (without dir). */
export const AllVariants = meta.story({ render: (_a, { globals }) => <VariantMatrix variants={figmaVariants} render={(p) => <div style={box}><GanttChartSample layout={p.layout} t={(en, ar) => sample(globals, en, ar)} /></div>} /> });
